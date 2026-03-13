"use client";

import {
  useFloating,
  offset,
  flip,
  shift,
  autoUpdate,
} from "@floating-ui/react";
import { useEffect } from "react";
import type { MockStation } from "./data/stationMockData";
import { PixelIcon } from "@/components/PixelIcon";

interface Props {
  station: MockStation;
  lineColor: string;
  lineName: string;
  referenceEl: Element | null;
  onClose: () => void;
}

export function StationPopover({
  station,
  lineColor,
  lineName,
  referenceEl,
  onClose,
}: Props) {
  const { refs, floatingStyles } = useFloating({
    elements: { reference: referenceEl ?? undefined },
    placement: "top",
    strategy: "fixed",
    middleware: [offset(14), flip({ padding: 12 }), shift({ padding: 12 })],
    whileElementsMounted: autoUpdate,
  });

  /* 외부 클릭으로 닫기 */
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      const floating = refs.floating.current;
      if (floating && !floating.contains(e.target as Node)) {
        onClose();
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [refs.floating, onClose]);

  return (
    <div
      ref={refs.setFloating}
      style={{ ...floatingStyles, zIndex: 50 }}
      className="w-72 bg-white pixel-box"
    >
      {/* 상단: 역명 + 노선 뱃지 */}
      <div
        className="flex items-center justify-between px-4 py-3 border-b-2 border-black"
        style={{ backgroundColor: lineColor + "22" }}
      >
        <div className="flex items-center gap-2">
          <span
            className="font-pixel text-white px-2 py-0.5 text-xs"
            style={{ backgroundColor: lineColor, border: "2px solid #000" }}
          >
            {lineName}
          </span>
          <span className="font-bold text-sm">{station.name}</span>
        </div>
        <button
          onClick={onClose}
          className="pixel-btn bg-white w-7 h-7 flex items-center justify-center text-xs font-bold"
          style={{ padding: 0 }}
        >
          ✕
        </button>
      </div>

      {/* 중단: 픽셀 일러스트 + 설명 */}
      <div className="px-4 py-3 flex items-start gap-3 border-b-2 border-gray-100">
        <div
          className="flex-shrink-0 p-2"
          style={{ border: "2px solid #000", background: lineColor + "18" }}
        >
          <PixelIcon name={station.iconName} size={48} />
        </div>
        <p className="text-xs leading-relaxed text-gray-600 pt-1">
          {station.description}
        </p>
      </div>

      {/* 하단: 추천 공고 */}
      <div className="px-4 py-3">
        <p
          className="font-pixel mb-2"
          style={{ fontSize: 8, color: "#555" }}
        >
          📍 인근 추천 공고
        </p>
        <div className="space-y-2">
          {station.jobs.map((job, i) => (
            <a
              key={i}
              href={job.jobUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pixel-btn flex items-center justify-between px-3 py-2 bg-white hover:bg-gray-50 w-full text-left"
            >
              <div>
                <p className="text-xs font-bold text-gray-800">{job.company}</p>
                <p className="text-xs text-gray-400">{job.role}</p>
              </div>
              <span
                className="text-xs font-pixel flex-shrink-0 ml-2"
                style={{ fontSize: 8, color: lineColor }}
              >
                도보{job.walkMinutes}분
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
