import Script from "next/script";

export function NaverMapScript() {
  const clientId = process.env.NEXT_PUBLIC_NAVER_MAP_CLIENT_ID;

  if (!clientId || clientId === "여기에_클라이언트_ID_입력") return null;

  return (
    <Script
      src={`https://oapi.map.naver.com/openapi/v3/maps.js?ncpKeyId=${clientId}`}
      strategy="afterInteractive"
    />
  );
}
