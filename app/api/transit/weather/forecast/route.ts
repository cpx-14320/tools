import { NextResponse } from "next/server";
import { cwaGet } from "@/lib/transit/cwa-client";
import { DISTRICT_DATASET_ID, DISTRICTS_BY_CITY } from "@/lib/transit/cwa-districts";
import { API_CACHE, jsonCached } from "@/lib/transit/api-cache";
import { buildWeatherDays, type CwaResponse, type CwaDistrictLocation } from "@/lib/transit/cwa-forecast";
import { taipeiForecastDate, type BlockForecast, type ForecastResponse } from "@/lib/transit/weather-forecast";

const MAX_BLOCKS = 8;

/** The county's paired weekly dataset follows the 3-day dataset by two IDs. */
function weeklyDatasetId(shortId: string): string {
  return "F-D0047-" + String(Number(shortId.slice(-3)) + 2).padStart(3, "0");
}

async function readLocation(datasetId: string, district: string): Promise<CwaDistrictLocation | undefined> {
  const data = await cwaGet<CwaResponse>(`/${datasetId}?LocationName=${encodeURIComponent(district)}`);
  return data.records?.Locations?.flatMap((group) => group.Location ?? []).find((location) => location.LocationName === district);
}

async function forecastForBlock(city: string, district: string, now: number): Promise<BlockForecast> {
  const dataset = DISTRICT_DATASET_ID[city];
  if (!dataset || !DISTRICTS_BY_CITY[city]?.includes(district)) {
    return { city, district, days: [], error: "查無此天氣地區" };
  }
  const [short, weekly] = await Promise.allSettled([
    readLocation(dataset, district),
    readLocation(weeklyDatasetId(dataset), district),
  ]);
  const shortLocation = short.status === "fulfilled" ? short.value : undefined;
  const weeklyLocation = weekly.status === "fulfilled" ? weekly.value : undefined;
  if (!shortLocation && !weeklyLocation) return { city, district, days: [], error: "天氣查詢失敗，請稍後再試" };
  return {
    city, district,
    days: buildWeatherDays(shortLocation, weeklyLocation, now),
    ...(!shortLocation || !weeklyLocation ? { error: "部分預報暫時無法取得" } : {}),
  };
}

/** Get both short-range and weekly forecasts for unique configured locations. */
export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const seen = new Set<string>();
  const requested: { city: string; district: string }[] = [];
  for (const entry of (params.get("blocks") ?? "").split(",")) {
    const [city, district] = entry.split("|").map((s) => s.trim());
    if (!city || !district) continue;
    const key = `${city}|${district}`;
    if (seen.has(key)) continue;
    seen.add(key);
    requested.push({ city, district });
    if (requested.length >= MAX_BLOCKS) break;
  }
  if (!requested.length) return NextResponse.json({ blocks: [], error: "缺少天氣地區" }, { status: 400 });
  const now = Date.now();
  const blocks = await Promise.all(requested.map(({ city, district }) => forecastForBlock(city, district, now)));
  const body: ForecastResponse = { date: taipeiForecastDate(now), updatedAt: new Date(now).toISOString(), blocks };
  return jsonCached(body, blocks.some((b) => b.error) ? "private, max-age=60" : API_CACHE.weather);
}
