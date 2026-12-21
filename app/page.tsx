import films from "./work/trailers.json";
import { T } from "./language";
import Link from "next/link";
import "./studio.css";

const work = [
  { number: "01", title: "TRAILERS", description: "Teasers · Trailers · Promos", href: "/work/trailers", className: "studio-service-trailers" },
  { number: "02", title: "FILMS & VIDEO", description: "Making Films · Personal · Commercial", href: "/work/films", className: "studio-service-editing" },
  { number: "03", title: "OAP & BRANDING", description: "On-Air Promotion · Network Design", href: "/work/branding", className: "studio-service-direction" },
];

export default function Home() {
  return (
    <div className="studio-page" id="top">
      <section className="studio-hero">
        <div className="studio-hero-photo" role="img" aria-label="Conceptual low-key cinematic portrait, not a client project" />
        <div className="studio-shell studio-hero-content">
          <p className="studio-overline">CREATIVE PRODUCTION STUDIO</p>
          <h1>The story lives<br />in the <em>cut.</em></h1>
          <p className="studio-hero-subtitle">CUTTRU</p>
          <p className="studio-hero-description">
            <T kr={<>영화 예고편부터 한 사람의 이야기까지.<br />기획하고 연출하고 편집합니다.</>} en={<>Film trailers, interviews and personal films.<br />From the first idea to the final cut.</>} />
          </p>
          <div className="studio-actions">
            <a className="studio-button studio-button-mint" href="#work"><T kr="작업물 보기" en="VIEW WORK" /> <span aria-hidden="true">↓</span></a>
            <Link className="studio-text-link" href="/consult"><T kr="프로젝트 문의" en="START A PROJECT" /> <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
        <div className="studio-hero-aside" aria-hidden="true">STORY<br />EDITING<br />EMOTION<br />IMPACT</div>
      </section>

      <section className="studio-shell legacy" id="work">
        <div><p className="studio-overline">SELECTED TRAILER CREDITS</p>
        <h2>25 <em>YEARS</em><br/>IN FILM</h2>
        <h3><T kr="영화의 첫인상을 만든 25년" en="The first impression of a film" /></h3>
        <p className="creditbody"><T kr="국내외 상업영화와 독립영화의 예고편을 기획·제작하고, 연출과 편집부터 최종 마무리까지 맡았습니다." en="I’ve produced and directed trailers for mainstream and independent films from Korea and abroad, handling every stage from concept to final edit and finishing." /></p>
        <Link href="/work/trailers"><T kr="대표 예고편 보기" en="View selected trailers" /> ↗</Link></div>
        <div className="shelf">{[0,1,2,5].map(i=><Link href="/work/trailers" key={i}><img src={films[i].poster} alt={films[i].titleKo}/><small><T kr={films[i].titleKo.split(":")[0]} en={films[i].title} /></small></Link>)}</div>
      </section>
      <section aria-label="Work"><div className="studio-services">
        {work.map((service, index) => (
          <Link href={service.href} className={`studio-service ${service.className}`} key={service.number}>
            <span className="studio-service-index">{service.number}</span>
            <div>
              <h2>{service.title}</h2>
              <p><T kr={["티저 · 예고편 · 프로모션", "메이킹 · 개인영화 · 광고", "방송 프로모션 · 채널 디자인"][index]} en={service.description} /></p>
            </div>
          <span className="studio-service-arrow" aria-hidden="true">↗</span></Link>
        ))}
      </div></section>

      <section id="services" className="offers studio-shell" aria-labelledby="offers-heading">
        <h2 className="studio-overline" id="offers-heading">SERVICES</h2>
        <div className="offer-grid">
          {[
            ["editing", "VIDEO EDITING", "인터뷰·롱폼·브랜드 영상 편집", "편집 견적"],
            ["personal", "PERSONAL FILM", "사진과 목소리로 완성하는 한 사람의 영화", "제작 상담"],
            ["consulting", "EDIT CONSULTING", "내 영상은 왜 몰입되지 않을까? 구조와 리듬, 감정선을 짚는 1:1 리뷰", "컨설팅 문의"],
            ["class", "EDITING CLASS", "왜 여기서 컷을 해야 할까? 직접 편집하며 배우는 실전 수업", "수업 문의"],
          ].map(([key, title, description, action], index) => (
            <Link key={key} href={`/consult?service=${key}`} className={index < 2 ? "offer major" : "offer"}>
              {index < 2 && <i aria-hidden="true" className={"still "+key}/>}
              <small>0{index+1}</small>
              <h3>{title}</h3>
              <p><T kr={description} en={["Interviews, long-form and brand videos", "Your life, told through film", "One-on-one feedback on structure and pacing", "One-day workshops and four-week courses"][index]} /></p>
              <span><T kr={action} en={["Request a quote", "Discuss a film", "Request a review", "Ask about classes"][index]} /> <span aria-hidden="true">↗</span></span>
            </Link>
          ))}
        </div>
        <p className="quote-note"><T kr="제작과 컨설팅은 개별 견적으로 진행합니다. 희망 예산을 알려주시면 일정과 작업 범위를 제안드립니다." en="Production and consulting are quoted individually. Share your budget for a tailored scope and timeline."/></p>
      </section>

      <section className="studio-book studio-shell" aria-label="For readers of Why Cut Here">
        <div>
          <p className="studio-overline">FROM THE BOOK · WHY CUT HERE</p>
          <h2><T kr="편집이 막히는 지점이 있나요?" en="Have a project in mind?" /></h2>
          <p><T kr="열 가지 질문으로 편집 방향을 점검하거나 작업 중인 영상을 직접 리뷰받으세요." en="Explore the free 10-question check, or request an editorial review of your actual work." /></p>
        </div>
        <Link className="studio-button studio-button-outline" href="/diagnosis"><T kr="무료 진단 시작" en="FREE PROJECT CHECK" /> <span aria-hidden="true">↗</span></Link>
      </section>

      <section className="studio-contact" id="contact">
        <div className="studio-shell studio-contact-inner">
          <p className="studio-overline">LET&apos;S MAKE A STRONGER STORY</p>
          <h2><T kr={<>어떤 이야기를<br /><em>만들고 싶으세요?</em></>} en={<>Let&apos;s talk about<br />your <em>project.</em></>} /></h2>
          <Link className="studio-button studio-button-outline" href="/consult"><T kr="문의하기" en="GET IN TOUCH" /> <span aria-hidden="true">↗</span></Link>
          <a href="mailto:cuttruedit@gmail.com" style={{ marginTop: 16, paddingBlock: 8, color: "#c8e5db", fontSize: 16, textDecoration: "underline", textUnderlineOffset: 4 }}>cuttruedit@gmail.com</a>
        </div>
      </section>
    </div>
  );
}
