import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
  className?: string;
}

/** 모든 페이지 공통: 하늘 배경 + 잔디 바닥 */
export function PixelLayout({ children, className = "" }: Props) {
  return (
    <div className={`min-h-screen flex flex-col ${className}`}>
      <div className="flex-1 pb-16">{children}</div>

      {/* 잔디 바닥 */}
      <div className="flex-shrink-0">
        {/* 어두운 잔디 선 */}
        <div
          style={{
            height: 6,
            backgroundColor: "#4aa02c",
            borderTop: "3px solid #000",
          }}
        />
        {/* 잔디 몸통 */}
        <div
          style={{
            height: 40,
            backgroundColor: "#5dbc39",
            borderTop: "3px solid #000",
            backgroundImage:
              "repeating-linear-gradient(90deg, transparent 0px, transparent 24px, rgba(0,0,0,0.08) 24px, rgba(0,0,0,0.08) 25px)",
          }}
        />
      </div>
    </div>
  );
}
