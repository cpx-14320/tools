"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import {
  FORECAST_DAYS, forecastDateLabel, forecastDates,
  forecastPeriodLabel, taipeiForecastDate, type BlockForecast, type ForecastResponse, type WeatherReading,
} from "@/lib/transit/weather-forecast";
import { ImageSlot } from "./image-slot";
import { ICON_PATHS } from "./icon-paths";
import { SkeletonBar } from "./skeleton";
import { BottomSheetModal } from "./bottom-sheet-modal";
import { DividedCard, Hint, IconButton, SegmentedTabs } from "./ui";
import { text } from "./theme";
import { NotebookPanel, NotebookSection } from "./notebook";

export interface WeatherBlock {
  id: string;
  city: string;
  district: string;
}

const HOUR = 60 * 60 * 1000;
const CARD_GAP = 8;
const blockKey = (city: string, district: string) => `${city}|${district}`;

interface ForecastState {
  now: number;
  data: Map<string, BlockForecast> | null;
  failed: boolean;
}

function useWeatherForecast(blocks: WeatherBlock[]): ForecastState {
  const [state, setState] = useState<ForecastState>(() => ({ now: Date.now(), data: null, failed: false }));
  const fingerprint = [...new Set(blocks.map((b) => blockKey(b.city, b.district)))].join(",");
  useEffect(() => {
    const controller = new AbortController();
    let timer: ReturnType<typeof setTimeout>;
    let pending = false;
    let lastHour = -1;

    function schedule() {
      clearTimeout(timer);
      timer = setTimeout(tick, HOUR - (Date.now() % HOUR) + 500);
    }

    async function refresh() {
      if (pending || !fingerprint || controller.signal.aborted) return;
      pending = true;
      const now = Date.now();
      lastHour = Math.floor(now / HOUR);
      const date = taipeiForecastDate(now);
      setState((old) => ({
        ...old,
        now,
        data: taipeiForecastDate(old.now) === date ? old.data : null,
      }));
      try {
        const unique = fingerprint.split(",");
        const chunks = Array.from({ length: Math.ceil(unique.length / 8) }, (_, i) => unique.slice(i * 8, i * 8 + 8));
        // The API accepts eight regions per request; existing configurations
        // with more areas still display all of their cards.
        const responses = await Promise.allSettled(chunks.map(async (chunk) => {
          const response = await fetch(`/api/transit/weather/forecast?blocks=${encodeURIComponent(chunk.join(","))}`, {
            cache: "no-store",
            signal: controller.signal,
          });
          if (!response.ok) throw Error("Weather request failed");
          return await response.json() as ForecastResponse;
        }));
        if (controller.signal.aborted) return;
        const data = new Map<string, BlockForecast>();
        let failed = false;
        for (const result of responses) {
          if (result.status === "rejected" || !result.value || result.value.date !== date || !Array.isArray(result.value.blocks)) {
            failed = true;
            continue;
          }
          for (const item of result.value.blocks) {
            data.set(blockKey(item.city, item.district), item);
            if (item.error) failed = true;
          }
        }
        setState((old) => ({ now, data: data.size ? data : (old.data ?? data), failed }));
      } finally {
        pending = false;
        if (!controller.signal.aborted && Math.floor(Date.now() / HOUR) !== lastHour) void refresh();
      }
    }

    function tick() {
      if (Math.floor(Date.now() / HOUR) !== lastHour && document.visibilityState === "visible") void refresh();
      schedule();
    }

    function visibilityChanged() {
      if (document.visibilityState === "visible") tick();
    }

    // A changed location list must not display the previous location's data.
    /* eslint-disable-next-line react-hooks/set-state-in-effect */
    setState({ now: Date.now(), data: null, failed: false });
    if (fingerprint) void refresh();
    schedule();
    document.addEventListener("visibilitychange", visibilityChanged);
    return () => {
      controller.abort();
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", visibilityChanged);
    };
  }, [fingerprint]);
  return state;
}

function weatherIcon(reading: WeatherReading) {
  if (reading.bucket === "rain") return ICON_PATHS.weatherRain;
  if (reading.label?.includes("晴") && reading.label.includes("雲")) return ICON_PATHS.weatherPartlyCloudy;
  if (reading.bucket === "sunny") return ICON_PATHS.weatherSunny;
  return reading.bucket === "cloudy" ? ICON_PATHS.weatherCloudy : undefined;
}

function hasReading(reading?: WeatherReading | null): reading is WeatherReading {
  return !!reading && (reading.temp !== undefined || !!reading.label || reading.pop !== undefined);
}

function WeatherCardSkeleton() {
  return (
    <div className="flex min-w-0 items-center gap-2">
      <div className="size-10 shrink-0 animate-pulse rounded-lg bg-[#E4DBF9]" />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <SkeletonBar width="72%" height={11} />
        <SkeletonBar width="54%" height={11} />
        <SkeletonBar width="86%" height={12} />
      </div>
    </div>
  );
}

function WeatherCard({ block, reading }: { block: WeatherBlock; reading?: WeatherReading | null }) {
  const icon = reading && weatherIcon(reading);
  return (
    <div className="flex min-w-0 items-center gap-2">
      {icon ? <ImageSlot src={icon} alt={reading?.label ?? "天氣"} className="size-10 shrink-0 rounded-lg" />
        : <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center text-xl text-[#9C94C4]">—</span>}
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <p className={`${text.meta} truncate`}>{block.city} {block.district}</p>
        <p className={text.meta}>降雨機率 {reading?.pop !== undefined ? `${reading.pop}%` : "—"}</p>
        <p className="text-xs font-medium text-[#4A3B7C]">
          {hasReading(reading)
            ? <>{reading.temp !== undefined ? `${reading.temp}°C` : "—"}{reading.label && `・${reading.label}`}</>
            : "暫無預報"}
        </p>
      </div>
    </div>
  );
}

function DayDots({ dates, index, onChange }: { dates: string[]; index: number; onChange?: (index: number) => void }) {
  return (
    <div className="flex items-center justify-center gap-2">
      {dates.map((date, i) => (
        <button key={date} type="button" aria-label={`切換至 ${forecastDateLabel(date)}`} aria-current={index === i ? "date" : undefined}
          disabled={!onChange} onClick={() => onChange?.(i)} className="grid place-items-center rounded-full">
          <span className={`size-2 rounded-full transition-colors ${index === i ? "bg-[#9A82C8]" : "bg-[#E4DBF9]"}`} />
        </button>
      ))}
    </div>
  );
}

function WeatherSection({ date, onDetails, onEdit, children }: { date: string; onDetails?: () => void; onEdit: () => void; children: ReactNode }) {
  return (
    <NotebookSection aria-label="天氣" title={`天氣 ${forecastDateLabel(date)}`} action={
      <>
        <IconButton icon="list-ul" size={28} onClick={onDetails} disabled={!onDetails} aria-label="天氣詳情" />
        <IconButton icon="pen" size={28} onClick={onEdit} aria-label="天氣區域設定" />
      </>
    }>
      <NotebookPanel>{children}</NotebookPanel>
    </NotebookSection>
  );
}

function WeatherDetails({ dates, index, onDateChange, blocks, forecast, onClose }: { dates: string[]; index: number; onDateChange: (index: number) => void; blocks: WeatherBlock[]; forecast: ForecastState; onClose: () => void }) {
  const date = dates[index];
  const dateArrowClass = "grid size-6 shrink-0 place-items-center rounded-full text-[#9C94C4] not-disabled:hover:bg-[#F3EFFC] not-disabled:hover:text-[#9A82C8] disabled:text-[#DDD6F3]";
  const [regionId, setRegionId] = useState(blocks[0]?.id ?? "");
  const selected = blocks.find((b) => b.id === regionId) ?? blocks[0];
  const day = selected && forecast.data?.get(blockKey(selected.city, selected.district))?.days.find((d) => d.date === date);
  return (
    <BottomSheetModal open title="天氣詳情" onClose={onClose} bodyClassName="flex flex-col gap-3 px-5 py-4">
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0 flex-1 overflow-x-auto">
          <SegmentedTabs items={blocks.map((b) => ({ key: b.id, label: `${b.city} ${b.district}` }))} value={selected?.id ?? ""} onChange={setRegionId} />
        </div>
        <div className="flex shrink-0 items-center gap-1 rounded-full border border-[#D5C7ED] bg-white py-1 pl-1 pr-2">
          <button type="button" className={dateArrowClass} disabled={index === 0} onClick={() => onDateChange(index - 1)} aria-label="前一天">‹</button>
          <span aria-live="polite" className="whitespace-nowrap text-sm font-medium tabular-nums text-[#4A3B7C]">{forecastDateLabel(date)}</span>
          <button type="button" className={dateArrowClass} disabled={index === dates.length - 1} onClick={() => onDateChange(index + 1)} aria-label="後一天">›</button>
        </div>
      </div>
      <p className={text.note}>中央氣象署提供近一天逐時氣溫、近3天分時天氣，以及7天逐12小時預報。每小時顯示所屬預報時段，缺少資料以「—」表示</p>
      {forecast.data === null ? (
        <DividedCard>{Array.from({ length: 5 }, (_, i) => <div key={i} className="px-3 py-3"><WeatherCardSkeleton /></div>)}</DividedCard>
      ) : !day ? <Hint center>此地區暫無預報</Hint> : (
        <DividedCard>
          {day.hours.map((reading) => {
            const icon = weatherIcon(reading);
            const period = forecastPeriodLabel(reading.weatherFrom, reading.weatherTo);
            const tempTime = forecastPeriodLabel(reading.temperatureFrom, reading.temperatureTo);
            const rainTime = forecastPeriodLabel(reading.popFrom, reading.popTo);
            return (
              <div key={reading.hour} className="flex items-center gap-2 px-3 py-2.5 text-xs">
                <span className="w-11 shrink-0 font-medium tabular-nums text-[#4A3B7C]">{String(reading.hour).padStart(2, "0")}:00</span>
                {icon ? <ImageSlot src={icon} alt={reading.label ?? "天氣"} className="size-10 shrink-0" /> : <span className="size-10 shrink-0" />}
                <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <p className="text-[#4A3B7C]">{reading.label ?? "—"}{period && <span className="ml-1 text-[#9C94C4]">{period}</span>}</p>
                  {tempTime && (!reading.temperatureTo && tempTime !== `${String(reading.hour).padStart(2, "0")}:00` || reading.temperatureTo) && <p className={text.meta}>氣溫預報 {tempTime}</p>}
                  {rainTime && rainTime !== period && <p className={text.meta}>降雨預報 {rainTime}</p>}
                </div>
                <div className="flex shrink-0 flex-col items-end gap-0.5 tabular-nums text-[#4A3B7C]">
                  <span>{reading.temp !== undefined ? `${reading.temp}°C` : "—"}</span>
                  <span className={text.meta}>{reading.pop !== undefined ? `降雨 ${reading.pop}%` : "降雨 —"}</span>
                </div>
              </div>
            );
          })}
        </DividedCard>
      )}
    </BottomSheetModal>
  );
}

export function WeatherCarousel({ blocks, onEdit }: { blocks: WeatherBlock[]; onEdit: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const gesture = useRef<{ id: number; x: number } | null>(null);
  const [index, setIndex] = useState(0);
  const [offset, setOffset] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const forecast = useWeatherForecast(blocks);
  const dates = forecastDates(forecast.now);
  const date = dates[index];

  function onPointerDown(e: ReactPointerEvent<HTMLDivElement>) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    gesture.current = { id: e.pointerId, x: e.clientX };
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function onPointerMove(e: ReactPointerEvent<HTMLDivElement>) {
    if (gesture.current?.id !== e.pointerId) return;
    setOffset(e.clientX - gesture.current.x);
  }

  function finishDrag(e: ReactPointerEvent<HTMLDivElement>, commit: boolean) {
    if (gesture.current?.id !== e.pointerId) return;
    if (commit) {
      const delta = e.clientX - gesture.current.x;
      const threshold = (containerRef.current?.clientWidth ?? 1) * 0.2;
      if (delta < -threshold) setIndex((i) => Math.min(FORECAST_DAYS - 1, i + 1));
      else if (delta > threshold) setIndex((i) => Math.max(0, i - 1));
    }
    gesture.current = null;
    setOffset(0);
    setDragging(false);
  }

  return (
    <WeatherSection date={date} onDetails={blocks.length ? () => setDetailsOpen(true) : undefined} onEdit={onEdit}>
      {blocks.length === 0 ? <Hint>還沒有設定天氣地區，點右上角編輯新增</Hint> : (
        <>
          <div ref={containerRef} className="touch-pan-y select-none overflow-hidden" style={{ cursor: dragging ? "grabbing" : "grab" }}
            onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={(e) => finishDrag(e, true)}
            onPointerCancel={(e) => finishDrag(e, false)} onLostPointerCapture={(e) => finishDrag(e, false)}>
            <div className="flex gap-2" style={{ transform: `translateX(calc(${-index * 100}% - ${index * CARD_GAP}px + ${offset}px))`, transition: dragging ? "none" : "transform 280ms ease" }}>
              {dates.map((day, dayIndex) => (
                <div key={day} aria-hidden={dayIndex !== index} className="grid w-full shrink-0 grid-cols-2 gap-2">
                  {blocks.map((block) => forecast.data === null ? <WeatherCardSkeleton key={block.id} />
                    : <WeatherCard key={block.id} block={block} reading={forecast.data.get(blockKey(block.city, block.district))?.days.find((d) => d.date === day)?.summary} />)}
                </div>
              ))}
            </div>
          </div>
          <DayDots dates={dates} index={index} onChange={setIndex} />
          {forecast.failed && <Hint>部分天氣預報暫時無法取得，稍後自動更新</Hint>}
        </>
      )}
      {detailsOpen && <WeatherDetails dates={dates} index={index} onDateChange={setIndex} blocks={blocks} forecast={forecast} onClose={() => setDetailsOpen(false)} />}
    </WeatherSection>
  );
}

export function WeatherCarouselSkeleton({ count, onEdit }: { count: number; onEdit: () => void }) {
  const dates = forecastDates();
  return (
    <WeatherSection date={dates[0]} onEdit={onEdit}>
      <div className="grid grid-cols-2 gap-2">
        {Array.from({ length: Math.max(1, count) }, (_, i) => <WeatherCardSkeleton key={i} />)}
      </div>
      <DayDots dates={dates} index={0} />
    </WeatherSection>
  );
}
