export type PixelIconName =
  | "star" | "book" | "noodles" | "electric-guitar" | "sakura-tree"
  | "house" | "users" | "clock" | "locomotive" | "map"
  | "game-controller" | "pin" | "message" | "copy" | "thumb-up"
  | "briefcase" | "coffee" | "pizza-slice" | "pencil" | "sparkles"
  | "arrow-right" | "arrow-left" | "caret-right"
  | "heart" | "star-empty" | "dancing-man" | "dancing-woman"
  | "sun" | "scooter" | "beer" | "device-laptop" | "rocket" | "rice"
  | "music";

interface Props {
  name: PixelIconName;
  size?: number;
  className?: string;
}

/** pixel-icons (shuqikhor/pixel-icons) 기반 픽셀 아이콘 */
export function PixelIcon({ name, size = 32, className = "" }: Props) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/pixel-icons/${name}.svg`}
      alt={name}
      width={size}
      height={size}
      className={className}
      style={{ imageRendering: "pixelated", display: "inline-block", verticalAlign: "middle", flexShrink: 0 }}
    />
  );
}

/** 유형 코드 → 픽셀 아이콘 이름 매핑 */
export const TYPE_ICON: Record<string, PixelIconName> = {
  "TYPE-A": "star",
  "TYPE-B": "book",
  "TYPE-C": "noodles",
  "TYPE-D": "electric-guitar",
  "TYPE-E": "sakura-tree",
  "TYPE-F": "house",
  "TYPE-G": "users",
  "TYPE-H": "clock",
};
