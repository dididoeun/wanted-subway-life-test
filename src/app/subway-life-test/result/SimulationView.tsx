"use client";

import { LINE_STATIONS } from "./data/stationMockData";
import { GeoLineMap } from "./GeoLineMap";

interface Props {
  typeCode: string;
  lineColor: string;
  lineName: string;
}

export function SimulationView({ typeCode, lineColor, lineName }: Props) {
  const stations = LINE_STATIONS[typeCode] ?? [];

  return (
    <GeoLineMap
      typeCode={typeCode}
      stations={stations}
      lineColor={lineColor}
      lineName={lineName}
    />
  );
}
