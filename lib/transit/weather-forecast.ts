/** Shared weather DTO and Taiwan calendar. All dates and displayed hours use UTC+8. */
export const FORECAST_DAYS = 7;
export type WeatherBucket = "sunny" | "cloudy" | "rain";

export interface WeatherReading {
  bucket?: WeatherBucket;
  label?: string;
  temp?: number;
  pop?: number;
  /** Actual CWA forecast validity; omitted if the provider returned no field. */
  weatherFrom?: string;
  weatherTo?: string;
  temperatureFrom?: string;
  temperatureTo?: string;
  popFrom?: string;
  popTo?: string;
}

export interface WeatherHour extends WeatherReading {
  hour: number;
}

export interface WeatherDay {
  date: string;
  summary: WeatherReading | null;
  hours: WeatherHour[];
}

export interface BlockForecast {
  city: string;
  district: string;
  days: WeatherDay[];
  error?: string;
}

export interface ForecastResponse {
  date: string;
  updatedAt: string;
  blocks: BlockForecast[];
}

const TAIPEI_OFFSET = 8 * 60 * 60 * 1000;
const HOUR = 60 * 60 * 1000;

export function taipeiForecastDate(now = Date.now(), offset = 0): string {
  return new Date(now + TAIPEI_OFFSET + offset * 24 * HOUR).toISOString().slice(0, 10);
}

export function forecastDates(now = Date.now()): string[] {
  return Array.from({ length: FORECAST_DAYS }, (_, i) => taipeiForecastDate(now, i));
}

export function forecastDateLabel(date: string): string {
  const parsed = new Date(date + "T00:00:00Z");
  if (!Number.isFinite(parsed.getTime())) return "";
  return `${parsed.getUTCMonth() + 1}/${parsed.getUTCDate()}(${"日一二三四五六"[parsed.getUTCDay()]})`;
}

export function forecastHourLabel(value: string): string {
  const instant = Date.parse(value);
  return Number.isFinite(instant) ? new Date(instant + TAIPEI_OFFSET).toISOString().slice(11, 16) : "";
}

export function forecastPeriodLabel(from?: string, to?: string): string {
  if (!from) return "";
  const start = forecastHourLabel(from);
  if (!to) return start;
  const end = forecastHourLabel(to);
  const nextDay = taipeiForecastDate(Date.parse(to)) !== taipeiForecastDate(Date.parse(from));
  return `${start}–${nextDay ? "隔日 " : ""}${end}`;
}
