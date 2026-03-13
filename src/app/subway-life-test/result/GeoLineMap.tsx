"use client";

import { useRef, useState, useCallback } from "react";
import type { MockStation } from "./data/stationMockData";
import { METRO_LINES, type MetroLine } from "./data/seoulMetroStations";
import { StationPopover } from "./StationPopover";

/* ── 설정 ── */
const SVG_W = 830;
const SVG_H = 530;
const MIN_LNG = 126.793;
const MAX_LAT = 37.712;
const SCALE = 1660;          // px per degree
const NODE_R = 10;
const TRAIN_W = 38;
const TRAIN_H = 26;

function project(lat: number, lng: number) {
  return {
    x: (lng - MIN_LNG) * SCALE + 38,
    y: (MAX_LAT - lat) * SCALE + 28,
  };
}

/* 유형 → 호선 번호 */
const TYPE_LINE: Record<string, MetroLine | null> = {
  "TYPE-A": 5, "TYPE-B": 2, "TYPE-C": 1,
  "TYPE-D": 6, "TYPE-E": 3, "TYPE-F": null,
  "TYPE-G": 2, "TYPE-H": 7,
};

/* 호선 기본 색상 (dimmed 상태에서도 쓸 수 있게) */
const LINE_BASE_COLOR: Record<number, string> = {
  1: "#0052A4", 2: "#00A84D", 3: "#EF7C1C", 4: "#00A5DE",
  5: "#996CAC", 6: "#CD7C2F", 7: "#747F00", 8: "#E6186C",
};

interface Props {
  typeCode: string;
  stations: MockStation[];
  lineColor: string;
  lineName: string;
}

function easeInOut(t: number) {
  return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
}

export function GeoLineMap({ typeCode, stations, lineColor, lineName }: Props) {
  const userLine = TYPE_LINE[typeCode];

  /* 열차 초기 위치 */
  const init = project(stations[0].lat, stations[0].lng);
  const [trainPos, setTrainPos] = useState(init);
  const [trainIdx, setTrainIdx] = useState(0);
  const [activeStation, setActiveStation] = useState<MockStation | null>(null);
  const [activeRef, setActiveRef] = useState<Element | null>(null);
  const moving = useRef(false);

  /* 드래그 스크롤 */
  const wrapRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; sl: number; st: number } | null>(null);

  /* 역 클릭 → 열차 순차 이동 */
  const handleStationClick = useCallback(async (
    idx: number, el: Element, station: MockStation,
  ) => {
    if (moving.current) return;
    moving.current = true;
    setActiveStation(null);

    let cur = trainIdx;
    const dir = idx > cur ? 1 : -1;

    while (cur !== idx) {
      const next = cur + dir;
      const from = project(stations[cur].lat, stations[cur].lng);
      const to = project(stations[next].lat, stations[next].lng);
      const t0 = performance.now();

      await new Promise<void>((resolve) => {
        function frame(now: number) {
          const t = Math.min((now - t0) / 350, 1);
          setTrainPos({
            x: from.x + (to.x - from.x) * easeInOut(t),
            y: from.y + (to.y - from.y) * easeInOut(t),
          });
          if (t < 1) requestAnimationFrame(frame);
          else resolve();
        }
        requestAnimationFrame(frame);
      });
      cur = next;
      setTrainIdx(cur);
    }

    moving.current = false;
    setActiveStation(station);
    setActiveRef(el);
  }, [trainIdx, stations]);

  /* 9호선(TYPE-F)용 세그먼트 polyline */
  const nineLine = typeCode === "TYPE-F"
    ? stations.map((s) => project(s.lat, s.lng)).map((p) => `${p.x},${p.y}`).join(" ")
    : null;

  return (
    <div>
      {/* 스크롤 / 드래그 컨테이너 */}
      <div
        ref={wrapRef}
        className="overflow-auto select-none cursor-grab active:cursor-grabbing"
        style={{ WebkitOverflowScrolling: "touch", maxHeight: 400 }}
        onMouseDown={(e) => {
          if (!wrapRef.current) return;
          drag.current = { x: e.clientX, y: e.clientY, sl: wrapRef.current.scrollLeft, st: wrapRef.current.scrollTop };
        }}
        onMouseMove={(e) => {
          if (!drag.current || !wrapRef.current) return;
          wrapRef.current.scrollLeft = drag.current.sl - (e.clientX - drag.current.x);
          wrapRef.current.scrollTop  = drag.current.st - (e.clientY - drag.current.y);
        }}
        onMouseUp={() => { drag.current = null; }}
        onMouseLeave={() => { drag.current = null; }}
      >
        <svg
          viewBox={`0 0 ${SVG_W} ${SVG_H}`}
          width={SVG_W} height={SVG_H}
          style={{ display: "block" }}
        >
          {/* ── 배경 전체 노선 (1~8호선) ── */}
          {(Object.entries(METRO_LINES) as [string, (typeof METRO_LINES)[MetroLine]][])
            .map(([lineNum, lineStations]) => {
              const ln = parseInt(lineNum) as MetroLine;
              const isUser = ln === userLine;
              const pts = lineStations.map((s) => {
                const p = project(s.lat, s.lng);
                return `${p.x},${p.y}`;
              }).join(" ");

              return (
                <polyline
                  key={lineNum}
                  points={pts}
                  fill="none"
                  stroke={isUser ? lineColor : LINE_BASE_COLOR[ln] ?? "#bbb"}
                  strokeWidth={isUser ? 7 : 3}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity={isUser ? 1 : 0.22}
                />
              );
            })}

          {/* ── 9호선 세그먼트 (TYPE-F 전용 하이라이트) ── */}
          {nineLine && (
            <polyline
              points={nineLine}
              fill="none"
              stroke={lineColor}
              strokeWidth={7}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          {/* ── 유저 호선 전체 역 도트 ── */}
          {userLine &&
            METRO_LINES[userLine].map((s, i) => {
              const p = project(s.lat, s.lng);
              return (
                <circle key={`dot-${i}`}
                  cx={p.x} cy={p.y} r={3.5}
                  fill="white"
                  stroke={lineColor}
                  strokeWidth={1.5}
                  opacity={0.7}
                />
              );
            })}

          {/* ── 클릭 가능 역 노드 + 역명 ── */}
          {stations.map((station, i) => {
            const p = project(station.lat, station.lng);
            const isActive = activeStation?.id === station.id;
            const above = i % 2 !== 0;

            return (
              <g key={station.id}
                onClick={(e) => handleStationClick(i, e.currentTarget, station)}
                style={{ cursor: "pointer" }}
              >
                {/* 활성 링 */}
                {isActive && (
                  <circle cx={p.x} cy={p.y} r={NODE_R + 6}
                    fill="none" stroke={lineColor} strokeWidth={2.5} opacity={0.4} />
                )}
                {/* 흰 외곽 */}
                <circle cx={p.x} cy={p.y} r={NODE_R + 2}
                  fill="white" />
                {/* 노드 */}
                <circle cx={p.x} cy={p.y} r={NODE_R}
                  fill={isActive ? lineColor : "white"}
                  stroke={lineColor}
                  strokeWidth={3}
                />
                {/* 역명 */}
                <text
                  x={p.x}
                  y={above ? p.y - NODE_R - 6 : p.y + NODE_R + 15}
                  textAnchor="middle"
                  fontSize={10}
                  fontWeight="bold"
                  fontFamily="'RoundedFixedsys', monospace"
                  fill={isActive ? lineColor : "#111"}
                  stroke="white"
                  strokeWidth={3.5}
                  paintOrder="stroke"
                >
                  {station.name}
                </text>
              </g>
            );
          })}

          {/* ── 열차 ── */}
          <g transform={`translate(${trainPos.x - TRAIN_W / 2},${trainPos.y - TRAIN_H - NODE_R - 5})`}>
            <rect x={3} y={3} width={TRAIN_W} height={TRAIN_H}
              rx={4} fill="#000" opacity={0.2} />
            <rect x={0} y={0} width={TRAIN_W} height={TRAIN_H}
              rx={4} fill={lineColor} stroke="#000" strokeWidth={2.5} />
            <rect x={3} y={4} width={TRAIN_W - 14} height={3.5}
              rx={1} fill="rgba(255,255,255,0.6)" />
            <rect x={4}  y={9} width={11} height={9} rx={1}
              fill="#c8e8f8" stroke="#000" strokeWidth={1.2} />
            <rect x={18} y={9} width={11} height={9} rx={1}
              fill="#c8e8f8" stroke="#000" strokeWidth={1.2} />
            <rect x={TRAIN_W - 8} y={0} width={8} height={TRAIN_H} rx={3}
              fill={lineColor} stroke="#000" strokeWidth={1.5}
              style={{ filter: "brightness(0.65)" }} />
            <rect x={TRAIN_W - 5} y={TRAIN_H / 2 - 3} width={3.5} height={7}
              rx={1} fill="#fffaaa" />
          </g>
        </svg>
      </div>

      {/* 팝오버 */}
      {activeStation && activeRef && (
        <StationPopover
          station={activeStation}
          lineColor={lineColor}
          lineName={lineName}
          referenceEl={activeRef}
          onClose={() => setActiveStation(null)}
        />
      )}
    </div>
  );
}
