"use client";

import { useKorean } from "../language";

export default function PrivacyPage() {
  if (useKorean()) return (
    <section className="shell privacy-wrap">
      <p className="eyebrow">PRIVACY</p>
      <h1>개인정보 처리방침</h1>
      <p className="privacy-updated">최종 수정일 2026년 10월 4일</p>
      <div className="privacy-copy">
        <p>CUTTRU는 프로젝트 검토 요청 시 제출하신 이름, 이메일 주소, 프로젝트 내용, 선택적으로 제공한 링크와 요청에 연결된 진단 결과를 수집합니다.</p>
        <p>이 정보는 프로젝트를 이해하고 요청에 답변하며 전문가 리뷰 가능성을 논의하는 데만 사용합니다.</p>
        <p>정보는 Supabase와 Netlify 등 CUTTRU 운영에 쓰이는 서비스를 통해 처리될 수 있습니다. 프로젝트 링크는 요청 검토에만 사용합니다. 제공할 권한이 있는 자료만 공유해 주세요.</p>
        <p>정보는 요청과 관련 업무 처리에 합리적으로 필요한 기간만 보관합니다. 요청 후 안내받은 회신 채널로 정보의 정정이나 삭제를 요청하실 수 있습니다.</p>
      </div>
    </section>
  );
  return (
    <section className="shell privacy-wrap">
      <p className="eyebrow">PRIVACY</p>
      <h1>Privacy Policy</h1>
      <p className="privacy-updated">Last updated: October 4, 2026</p>

      <div className="privacy-copy">
        <p>
          <span className="notranslate" translate="no" lang="en">CUTTRU</span> collects the information
          you submit when requesting a project review, including your name, email address, project details,
          optional project link, and any diagnosis result connected to the request.
        </p>

        <p>
          We use this information only to understand your project, respond to your request, and discuss
          a possible professional review.
        </p>

        <p>
          Your information may be processed using services that operate
          {" "}<span className="notranslate" translate="no" lang="en">CUTTRU</span>, including Supabase
          and Netlify. Project links are used only for reviewing the request. Please share only material
          you are authorized to provide.
        </p>

        <p>
          Information is kept only as long as reasonably needed to handle the request and related work.
          You may ask for submitted information to be corrected or deleted through the reply channel
          provided after your request.
        </p>
      </div>
    </section>
  );
}
