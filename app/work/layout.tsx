import { T } from "../language";
import Link from "next/link";
import "../studio.css";
export default function WorkLayout({children}: {children: React.ReactNode}) {
  return <div className="studio-page studio-portfolio-page"><nav className="studio-shell studio-portfolio-nav" aria-label="Portfolio"><a href="/#work"><T kr="← 모든 작업물" en="← ALL WORK" /></a><Link href="/work/trailers"><T kr="예고편" en="TRAILERS" /></Link><Link href="/work/films"><T kr="영화와 영상" en="FILMS &amp; VIDEO" /></Link><Link href="/work/branding"><T kr="방송 브랜딩" en="OAP &amp; BRANDING" /></Link></nav>{children}</div>;
}
