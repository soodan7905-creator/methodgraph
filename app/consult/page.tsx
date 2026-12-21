"use client";
import { useKorean } from "../language";

import { FormEvent, Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";

const services = [
  ["editing", "Video editing · 편집 견적", "원본 분량, 희망 완성 길이와 납기를 알려주세요."],
  ["personal", "Personal film · 개인영화", "누구의 이야기인가요? 제작 목적, 사진·영상 보유량과 희망 납기를 알려주세요."],
  ["consulting", "Edit consulting · 1:1 상담", "편집하면서 가장 고민되는 장면이나 피드백이 필요한 부분을 알려주세요."],
  ["class", "Editing class · 수업 문의", "편집 경험, 사용 프로그램과 희망 일정을 알려주세요."],
];

function ConsultForm() {
  const ko = useKorean();
  const params = useSearchParams();
  const requested = params.get("service") ?? (params.has("score") || params.has("focus") ? "consulting" : "");
  const [choice, setChoice] = useState<string | null>(null);
  const selected = services.find(([key]) => key === (choice ?? requested));
  const service = selected?.[0] ?? "";
  const [mode,setMode] = useState("unknown");
  const isClass = service === "class";
  const [state, setState] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("sending");

    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    if (!selected) {
      setState("idle");
      return;
    }
    // Keep the existing API and notification fields in sync.
    if (service !== "personal") form.set("project_type", selected[1].split(" · ")[0] + " / " + form.get("project_type"));
    if (!isClass) {
      // Keep both delivery channels on the existing form schema.
      const budget = mode === "amount" ? [form.get("currency"), form.get("amount")].join(" ")
        : mode === "quote" ? "전문가 제안 요청" : "예산 미정";
      const deadline = form.get("deadline") || "미정";
      form.set("challenge", [`희망 예산: ${budget}`, `희망 완료일: ${deadline}`, "", form.get("challenge")].join("\n"));
      for (const field of ["amount", "currency", "deadline"]) form.delete(field);
    }
    const entries = Object.fromEntries(form.entries());

    try {
      const response = await fetch("/api/consultations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(entries),
      });

      const data = await response.json();

      if (!response.ok) {
        setState("error");
        setMessage(ko ? "문의 내용을 확인하고 다시 시도해 주세요." : data.error ?? "Your request could not be saved. Please try again shortly.");
        return;
      }

    } catch {
      setState("error");
      setMessage(ko ? "전송 상태를 확인할 수 없습니다." : "Please check your connection.");
      return;
    }

    try {
      const netlifyBody = new URLSearchParams();
      netlifyBody.set("form-name", "project-review");
      netlifyBody.set("bot-field", "");
      for (const [key, value] of form.entries()) {
        netlifyBody.set(key, String(value));
      }

      await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: netlifyBody.toString(),
      });
    } catch {
      // Supabase remains the source of truth even if the notification submission fails.
    }

    setState("success");
    setMessage(ko ? "문의가 접수되었습니다." : "Your inquiry has been received.");
    formElement.reset();
    setMode("unknown");
  }

  return (
    <form autoComplete="off" className="consult-form" onSubmit={submit}>
      <input type="hidden" name="diagnosis_score" value={params.get("score") ?? ""} />
      <input type="hidden" name="diagnosis_focus" value={params.get("focus") ?? ""} />

      <label>
        {ko ? "문의 유형" : "Service"}
        <select required value={service} disabled={state === "sending"} onChange={event => {
          setMode("unknown");
          setChoice(event.target.value);
          setState("idle");
          setMessage("");
        }}>
          <option value="" disabled>{ko ? "서비스 선택" : "Select a service"}</option>
          {services.map(([key, label]) => <option key={key} value={key}>{label.split(" · ")[ko ? 1 : 0]}</option>)}
        </select>
      </label>

      {isClass ? <aside className="fee">{ko ? "원데이 120,000원 · 4주 450,000원" : "One day KRW 120,000 · Four weeks KRW 450,000"}</aside> : service && <div className="budget" key={service}>
        <label>{ko?"희망 예산":"Preferred budget"}
          <select value={mode} onChange={e=>setMode(e.target.value)}>
            <option value="unknown">{ko?"예산 미정":"Undecided"}</option>
            <option value="amount">{ko?"직접 입력":"Enter amount"}</option>
            <option value="quote">{ko?"전문가 제안 요청":"Request a proposal"}</option>
          </select></label>
        {mode==="amount" && <div className="amount"><select name="currency" aria-label={ko?"통화":"Currency"}><option>KRW</option><option>USD</option></select><input name="amount" aria-label={ko?"금액":"Amount"} type="number" required min="1" inputMode="numeric" placeholder={ko?"금액 입력":"Amount"}/></div>}
        <small>{ko?"예산은 상담용 참고 금액입니다. 최종 견적은 작업 범위와 일정에 따라 협의합니다.":"Your budget guides the discussion. Final fees depend on scope and schedule."}</small>
        <label>{ko?"희망 완료일 (선택)":"Preferred deadline (optional)"}<input name="deadline" type="date"/></label>
      </div>}

      <label>
        {ko ? "이름" : "Name"}
        <input name="name" required maxLength={80} />
      </label>

      <label>
        {ko ? "이메일" : "Email"}
        <input name="email" type="email" required maxLength={160} />
      </label>

      {isClass ? (
        <label>
          {ko ? "희망 과정" : "Course"}
          <select name="project_type" required defaultValue="">
            <option value="" disabled>{ko ? "과정 선택" : "Select a course"}</option>
            <option value="One-day">{ko ? "원데이" : "One-day"}</option>
            <option value="4 weeks">{ko ? "4주" : "Four weeks"}</option>
            <option value="Undecided">{ko ? "상담 후 결정" : "Undecided"}</option>
          </select>
          {/* The existing intake API requires a stage even for initial class enquiries. */}
          <input type="hidden" name="project_stage" value="Idea / concept" />
        </label>
      ) : (
        <>
          {service === "personal" ? (
            <input type="hidden" name="project_type" value="Personal film" />
          ) : (
            <label>
              {ko ? "영상 종류" : "Project type"}
              <select name="project_type" required defaultValue="">
                <option value="" disabled>{ko ? "영상 종류 선택" : "Select a project type"}</option>
                <option value="Personal film">{ko ? "개인영화" : "Personal film"}</option>
                <option value="YouTube / channel video">{ko ? "유튜브 · 채널 영상" : "YouTube / channel video"}</option>
                <option value="Brand / promotional video">{ko ? "브랜드 · 홍보 영상" : "Brand / promotional video"}</option>
                <option value="Film / trailer">{ko ? "영화 · 예고편" : "Film / trailer"}</option>
                <option value="Documentary / interview">{ko ? "다큐멘터리 · 인터뷰" : "Documentary / interview"}</option>
                <option value="Other video project">{ko ? "기타 영상" : "Other video project"}</option>
              </select>
            </label>
          )}

          <label>
            {ko ? "제작 단계" : "Project stage"}
            <select name="project_stage" required defaultValue="">
              <option value="" disabled>{ko ? "제작 단계 선택" : "Select the current stage"}</option>
              <option value="Idea / concept">{ko ? "구상" : "Idea / concept"}</option>
              <option value="Treatment / script">{ko ? "구성안 · 대본" : "Treatment / script"}</option>
              <option value="Rough cut">{ko ? "가편집" : "Rough cut"}</option>
              <option value="Fine cut / near final">{ko ? "완성 직전" : "Fine cut / near final"}</option>
              <option value="Finished video">{ko ? "완성본" : "Finished video"}</option>
            </select>
          </label>

          <label>
            {ko ? "영상 링크" : "Project link"} <span className="optional">{ko ? "(선택)" : "(optional)"}</span>
            <input
              name="project_link"
              type="url"
              maxLength={500}
              placeholder="YouTube, Vimeo, Frame.io, Google Drive, etc."
            />
          </label>

        </>
      )}

      <label>
        {isClass ? (ko ? "편집 경험과 희망 일정" : "Experience & availability") : (ko ? "문의 내용" : "Inquiry")}
        <textarea
          name="challenge"
          required
          rows={6}
          maxLength={1500}
          placeholder={ko ? selected?.[2] ?? "어떤 도움이 필요하세요?" : ({
            editing: "Source duration, desired length and deadline",
            personal: "Whose story is it? Describe your photos, footage and deadline.",
            consulting: "Which scene or editing decision would you like feedback on?",
            class: "Your experience, editing software and availability",
          } as Record<string, string>)[service] ?? "How can we help?"}
        />
      </label>

      <label className="consent">
        <input type="checkbox" name="privacy_consent" value="true" required />
        <span>
          {ko ? "문의 답변을 위한 개인정보 수집 및 이용에 동의합니다." : "I agree that the information I submit may be used to respond to this inquiry."}{" "}
          <a href="/privacy" target="_blank" rel="noreferrer">{ko ? "개인정보 처리방침" : "Privacy Policy"}</a>
        </span>
      </label>

      <button className="button primary" disabled={state === "sending"}>
        {state === "sending" ? (ko ? "전송 중…" : "Sending…") : (ko ? "문의 보내기" : "Send inquiry")}
      </button>

      {message && <p role="status" className={"form-message " + state}>{message}</p>}
    </form>
  );
}

export default function ConsultPage() {
  const ko = useKorean();
  return (
    <section className="shell consult-wrap">
      <div className="consult-intro">
        <p className="eyebrow">CUTTRU · CONTACT</p>
        <h1>{ko ? "문의하기" : "Get in touch."}</h1>
        <p className="reviewer-credit">{ko ? "영상 편집 · 개인영화 · 컨설팅 · 수업" : "Editing · Personal films · Consulting · Classes"}</p>
        <p>{ko ? "문의 유형을 선택해 주세요. 제작과 컨설팅은 작업 범위와 견적을, 수업은 과정별 일정과 수강료를 확인해 이메일로 안내드립니다." : "Choose a service and tell us what you need. We’ll reply by email with availability and pricing."}</p>
      </div>

      <Suspense fallback={<p>{ko ? "문의 양식을 준비하고 있어요." : "Preparing the request form…"}</p>}>
        <ConsultForm />
      </Suspense>
    </section>
  );
}
