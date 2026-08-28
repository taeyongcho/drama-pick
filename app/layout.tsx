import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.slogan}`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  openGraph: {
    siteName: SITE.name,
    type: "website",
    locale: "ko_KR",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>
        <header className="site-header">
          <div className="container">
            <Link href="/" className="logo">
              드라마<span>픽</span>
            </Link>
            <nav className="nav">
              <Link href="/">홈</Link>
              <Link href="/about">소개</Link>
            </nav>
          </div>
        </header>
        <main className="container">{children}</main>
        <footer className="site-footer">
          <div className="container">
            <p>
              본 사이트는 쿠팡 파트너스 등 제휴 마케팅 활동의 일환으로, 상품
              구매 시 일정액의 수수료를 제공받을 수 있습니다.
            </p>
            <p style={{ marginTop: 8 }}>
              드라마 캡처 이미지를 사용하지 않으며, 방송사·제작사와 무관한
              팬 큐레이션 서비스입니다. © {new Date().getFullYear()}{" "}
              {SITE.name}
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
