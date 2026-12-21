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
          <p className="studio-overline">CREATIVE EDITORIAL STUDIO</p>
          <h1>The story lives<br />in the <em>cut.</em></h1>
          <p className="studio-hero-subtitle">CUTTRU</p>
          <p className="studio-hero-description">
            <T kr={<>영화 편집 경력 25년.<br />예고편부터 한 사람의 이야기까지 편집합니다.</>} en={<>Trailers, editorial direction, and storytelling.<br />Shaped by 25 years in professional film editing.</>} />
          </p>
          <div className="studio-actions">
            <a className="studio-button studio-button-mint" href="#work"><T kr="작업물 보기" en="VIEW WORK" /> <span aria-hidden="true">↓</span></a>
            <Link className="studio-text-link" href="/consult"><T kr="프로젝트 문의" en="START A PROJECT" /> <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
        <div className="studio-hero-aside" aria-hidden="true">STORY<br />EDITING<br />EMOTION<br />IMPACT</div>
      </section>

      <section id="work" aria-label="Work"><div className="studio-services">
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
            ["personal", "PERSONAL FILM", "당신의 삶을 한 편의 영화로", "제작 상담"],
            ["consulting", "EDIT CONSULTING", "편집 중인 영상의 구조와 리듬을 짚는 1:1 피드백", "컨설팅 문의"],
            ["class", "EDITING CLASS", "원데이·4주 실전 편집 클래스", "수업 문의"],
          ].map(([key, title, description, action], index) => (
            <Link key={key} href={`/consult?service=${key}`} className={index < 2 ? "offer major" : "offer"}>
              <h3>{title}</h3>
              <p><T kr={description} en={["Interviews, long-form and brand videos", "Your life, told through film", "One-on-one feedback on structure and pacing", "One-day workshops and four-week courses"][index]} /></p>
              <span><T kr={action} en={["Request a quote", "Discuss a film", "Request a review", "Ask about classes"][index]} /> <span aria-hidden="true">↗</span></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="studio-about" id="about">
        <div className="studio-about-art" aria-hidden="true"><span>FRAME / 001</span><span>STORY IS A SERIES OF DECISIONS.</span></div>
        <div className="studio-about-copy">
          <p className="studio-overline">ABOUT CUTTRU</p>
          <h2><T kr={<>편집은 무엇을<br />덜어낼지, <em>무엇을<br />남길지 고르는 일.</em></>} en={<>Editing is not just<br />what you remove.<br /><em>It&apos;s what you choose<br />to keep.</em></>} /></h2>
          <p><T kr="이야기의 중심을 찾고 감정의 흐름에 맞춰 장면을 잇습니다." en="We find the story, shape its emotional rhythm, and make every cut count." /></p>
          <Link href="/consult" className="studio-text-link"><T kr="프로젝트 상담" en="DISCUSS A PROJECT" /> <span aria-hidden="true">↗</span></Link>
        </div>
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
        </div>
      </section>
    </div>
  );
}
