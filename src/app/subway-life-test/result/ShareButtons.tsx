"use client";

export function ShareButtons({
  typeCode,
  typeName,
  typeEmoji,
}: {
  typeCode: string;
  typeName: string;
  typeEmoji: string;
}) {
  const shareUrl = `https://wanted.co.kr/subway-life-test/result?type=${typeCode}&ref=share`;
  const shareText = `나는 ${typeEmoji} ${typeName}! 당신의 직장생활 유형은 뭔가요?`;

  return (
    <div className="flex gap-3">
      <a
        href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="pixel-btn flex-1 py-3 text-xs font-bold text-white"
        style={{ background: "#000" }}
      >
        𝕏 트위터
      </a>
      <button
        onClick={() => navigator.clipboard.writeText(`${shareText}\n${shareUrl}`)}
        className="pixel-btn flex-1 py-3 text-xs font-bold"
        style={{ background: "#e5e7eb", color: "#1a0a00" }}
      >
        🔗 링크 복사
      </button>
    </div>
  );
}
