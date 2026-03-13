"use client";

import { useEffect, useRef } from "react";
import type { StationCoord } from "@/lib/data/stationCoords";

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    naver: any;
  }
}

interface Props {
  stations: StationCoord[];
  lineColor: string;
  lineName: string;
}

export function SubwayMap({ stations, lineColor, lineName }: Props) {
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mapRef.current || stations.length === 0) return;

    const initMap = () => {
      const center = stations[Math.floor(stations.length / 2)];

      const map = new window.naver.maps.Map(mapRef.current, {
        center: new window.naver.maps.LatLng(center.lat, center.lng),
        zoom: 14,
        mapTypeId: window.naver.maps.MapTypeId.NORMAL,
      });

      // 지하철 레이어 활성화
      const subwayLayer = new window.naver.maps.TransitLayer();
      subwayLayer.setMap(map);

      // 역마다 마커 표시
      stations.forEach((station) => {
        const marker = new window.naver.maps.Marker({
          position: new window.naver.maps.LatLng(station.lat, station.lng),
          map,
          icon: {
            content: `
              <div style="
                background:${lineColor};
                color:#fff;
                font-size:11px;
                font-weight:700;
                padding:4px 8px;
                border-radius:20px;
                white-space:nowrap;
                box-shadow:0 2px 6px rgba(0,0,0,0.3);
              ">${station.name}</div>
            `,
            anchor: new window.naver.maps.Point(0, 0),
          },
        });

        const infoWindow = new window.naver.maps.InfoWindow({
          content: `<div style="padding:8px 12px;font-size:13px;font-weight:600;">${station.name} (${lineName})</div>`,
        });

        window.naver.maps.Event.addListener(marker, "click", () => {
          if (infoWindow.getMap()) {
            infoWindow.close();
          } else {
            infoWindow.open(map, marker);
          }
        });
      });

      // 모든 마커가 보이도록 bounds 조정
      if (stations.length > 1) {
        const bounds = new window.naver.maps.LatLngBounds(
          new window.naver.maps.LatLng(
            Math.min(...stations.map((s) => s.lat)),
            Math.min(...stations.map((s) => s.lng))
          ),
          new window.naver.maps.LatLng(
            Math.max(...stations.map((s) => s.lat)),
            Math.max(...stations.map((s) => s.lng))
          )
        );
        map.fitBounds(bounds, { top: 60, right: 40, bottom: 60, left: 40 });
      }
    };

    if (window.naver?.maps) {
      initMap();
    } else {
      const script = document.querySelector('script[src*="oapi.map.naver.com"]');
      if (script) {
        script.addEventListener("load", initMap);
      }
    }
  }, [stations, lineColor, lineName]);

  return (
    <div
      ref={mapRef}
      className="w-full rounded-2xl overflow-hidden"
      style={{ height: 280 }}
    />
  );
}
