import { T } from "../../language";
import OapVideo from "./OapVideo";

export const metadata = { title: "OAP & Branding | CUTTRU" };

export default function BrandingPage() {
  return (
    <section className="studio-shell studio-portfolio-content">
      <p className="studio-overline">CUTTRU / ON-AIR PROMOTION</p>
      <h1><T kr="방송 브랜딩" en="OAP &amp; BRANDING" /></h1>
      <p className="studio-work-intro"><T kr="채널 아이덴티티와 방송 모션 디자인" en="Network identity. Motion. Broadcast design." /></p>
      <div className="studio-branding-list">
        <article className="studio-portfolio-block">
          <p className="studio-overline">2007 / NETWORK DESIGN</p>
          <h2>MBC every1</h2>
          <p><T kr="방송 프로모션과 채널 디자인" en="On-air promotion &amp; network design" /></p>
          <div className="studio-branding-video">
            <OapVideo
              src="/work/oap/mbc-every1.mp4"
              poster="/work/oap/mbc-every1.jpg"
              label="MBC every1 network design"
            />
          </div>
        </article>
        <article className="studio-portfolio-block">
          <p className="studio-overline">2002 / NETWORK DESIGN</p>
          <h2>Tooniverse<br />Queeny<br />OnGameNet</h2>
          <p lang="ko">투니버스 · 퀴니 · 온게임넷</p>
          <div className="studio-branding-video">
            <OapVideo
              src="/work/oap/tooniverse-queeny-ongamenet.m3u8"
              poster="/work/oap/tooniverse-queeny-ongamenet.jpg"
              label="Tooniverse, Queeny and OnGameNet network design"
              preload="none"
            />
          </div>
        </article>
      </div>
    </section>
  );
}
