import { forecastDates, taipeiForecastDate, type WeatherBucket, type WeatherDay, type WeatherHour, type WeatherReading } from "./weather-forecast";

interface CwaElementValue {
  Temperature?: string;
  Weather?: string;
  WeatherCode?: string;
  ProbabilityOfPrecipitation?: string;
}

interface CwaTimeEntry {
  DataTime?: string;
  StartTime?: string;
  EndTime?: string;
  ElementValue?: CwaElementValue[];
}

interface CwaWeatherElement {
  ElementName: string;
  Time?: CwaTimeEntry[];
}

export interface CwaDistrictLocation {
  LocationName: string;
  WeatherElement?: CwaWeatherElement[];
}

export interface CwaResponse {
  records?: { Locations?: { Location?: CwaDistrictLocation[] }[] };
}

interface Slot {
  start: number;
  end: number;
  point: boolean;
  value: CwaElementValue;
}

const HOUR = 60 * 60 * 1000;

function parseTime(value?: string): number {
  if (!value) return NaN;
  const normalized = value.replace(" ", "T");
  return Date.parse(/(?:Z|[+-]\d{2}:\d{2})$/.test(normalized) ? normalized : normalized + "+08:00");
}

function slotsFor(location: CwaDistrictLocation | undefined, name: string): Slot[] {
  const times = location?.WeatherElement?.find((e) => e.ElementName === name)?.Time ?? [];
  const ordered = times.map((t) => ({
    start: parseTime(t.StartTime ?? t.DataTime),
    end: parseTime(t.EndTime),
    point: !t.StartTime,
    value: t.ElementValue?.[0] ?? {},
  })).filter((t) => Number.isFinite(t.start)).sort((a, b) => a.start - b.start);
  // Temperature DataTime is hourly at first and later every 3 hours. A point
  // represents its own timestamp, not a continuously measured value. For the
  // intervening hours retain the source forecast time and bound it by next point.
  return ordered.map((slot, i) => ({
    ...slot,
    end: Number.isFinite(slot.end) && slot.end > slot.start ? slot.end
      : slot.start + Math.max(HOUR, Math.min(3 * HOUR, (ordered[i + 1]?.start ?? slot.start + HOUR) - slot.start)),
  }));
}

function bucketFromCode(code?: string, label?: string): WeatherBucket | undefined {
  const n = code?.trim() ? Number(code) : NaN;
  if (Number.isFinite(n) && n >= 1) return n <= 3 ? "sunny" : n <= 7 ? "cloudy" : "rain";
  if (!label || label === "-") return undefined;
  if (/雨|雷|雪/.test(label)) return "rain";
  if (/晴/.test(label)) return "sunny";
  return "cloudy";
}

function numeric(value?: string): number | undefined {
  if (value === undefined || !value.trim() || value === "-") return undefined;
  const n = Number(value);
  return Number.isFinite(n) ? n : undefined;
}

function findSlot(slots: Slot[], at: number): Slot | undefined {
  // Start is inclusive, end exclusive. Cross-midnight intervals stay valid.
  return slots.find((slot) => slot.start <= at && at < slot.end);
}

function fieldAt(short: Slot[], weekly: Slot[], at: number, key: keyof CwaElementValue) {
  const usable = (slot?: Slot) => slot && slot.value[key] !== undefined && slot.value[key] !== "" && slot.value[key] !== "-" ? slot : undefined;
  return usable(findSlot(short, at)) ?? usable(findSlot(weekly, at));
}

export function buildWeatherDays(short: CwaDistrictLocation | undefined, weekly: CwaDistrictLocation | undefined, now = Date.now()): WeatherDay[] {
  const temperatures = slotsFor(short, "溫度");
  const averageTemperatures = slotsFor(weekly, "平均溫度");
  const shortWeather = slotsFor(short, "天氣現象");
  const weeklyWeather = slotsFor(weekly, "天氣現象");
  const shortPop = slotsFor(short, "3小時降雨機率");
  const weeklyPop = slotsFor(weekly, "12小時降雨機率");
  const sourceTime = (ms: number) => new Date(ms).toISOString();

  function readingAt(at: number): WeatherReading {
    const t = fieldAt(temperatures, averageTemperatures, at, "Temperature");
    const w = fieldAt(shortWeather, weeklyWeather, at, "Weather");
    const p = fieldAt(shortPop, weeklyPop, at, "ProbabilityOfPrecipitation");
    const temp = numeric(t?.value.Temperature);
    const pop = numeric(p?.value.ProbabilityOfPrecipitation);
    return {
      temp,
      ...(temp !== undefined && t ? { temperatureFrom: sourceTime(t.start), temperatureTo: t.point ? undefined : sourceTime(t.end) } : {}),
      label: w?.value.Weather,
      bucket: bucketFromCode(w?.value.WeatherCode, w?.value.Weather),
      ...(w ? { weatherFrom: sourceTime(w.start), weatherTo: sourceTime(w.end) } : {}),
      ...(pop !== undefined && pop >= 0 && pop <= 100 && p ? { pop, popFrom: sourceTime(p.start), popTo: sourceTime(p.end) } : {}),
    };
  }

  const today = taipeiForecastDate(now);
  const currentHour = new Date(now + 8 * HOUR).getUTCHours();
  const available = (reading: WeatherReading) => reading.temp !== undefined || reading.label !== undefined || reading.pop !== undefined;
  return forecastDates(now).map((date) => {
    const start = Date.parse(date + "T00:00:00+08:00");
    const hours: WeatherHour[] = Array.from({ length: 24 }, (_, hour) => ({ hour, ...readingAt(start + hour * HOUR) }));
    const preferredHour = date === today ? currentHour : 12;
    const preferred = hours[preferredHour];
    const summary = available(preferred) ? preferred
      : hours.slice(preferredHour).find(available) ?? hours.find(available) ?? null;
    return { date, summary, hours };
  });
}
