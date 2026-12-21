import { LanguageProvider, LanguageSwitch, T } from "./language";
import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "CUTTRU | Creative Production Studio",
  description: "CUTTRU | Video editing, personal films, editing consultations and classes. 영화 편집 경력 25년의 편집자가 진행하는 영상 편집·개인영화 제작·1:1 컨설팅·편집 수업.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>
        <LanguageProvider>
        <header className="site-header">
          <Link href="/" className="brand"><span className="notranslate" translate="no" lang="en">CUTTRU</span></Link>
          <nav aria-label="Main navigation">
            <Link href="/#work"><T kr="작업물" en="WORK" /></Link>
            <Link href="/#services"><T kr="서비스" en="SERVICES" /></Link>
            <Link href="/diagnosis"><T kr="무료 진단" en="FREE CHECK" /></Link>
            <Link href="/consult"><T kr="문의" en="CONTACT" /></Link>
          </nav>
          <LanguageSwitch />
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <strong><span className="notranslate" translate="no" lang="en">CUTTRU</span></strong>
          <div className="footer-meta">
            <span><T kr="예고편 · 편집 · 연출" en="TRAILERS · EDITING · DIRECTION" /></span>
            <Link className="footer-privacy" href="/privacy"><T kr="개인정보 처리방침" en="Privacy" /></Link>
          </div>
        </footer>
        </LanguageProvider>
      </body>
    </html>
  );
}
