"use client";
import { useKorean } from "../language";

import Link from "next/link";
import { useMemo, useState } from "react";

const questions = [
  { axis: "Purpose", text: "I can explain in one sentence who this video is for and what should change for them after watching it." },
  { axis: "Core", text: "There is one thing the audience absolutely needs to remember." },
  { axis: "Audience", text: "I make decisions based on what the target audience needs, not only on what I want to show." },
  { axis: "Structure", text: "The opening, development, and ending each have a clear role, and there is a reason for the order of scenes." },
  { axis: "Focus", text: "I can remove explanations, scenes, or repetition that are not necessary to preserve the meaning." },
  { axis: "Emotion", text: "I know where the audience should become curious, tense, moved, or emotionally engaged." },
  { axis: "Evidence", text: "The video shows ideas through scenes, people, examples, or actions instead of relying only on explanation." },
  { axis: "Rhythm", text: "I adjust pacing to the amount of information and emotional change, rather than simply making the video faster." },
  { axis: "Finish", text: "I have a clear standard for whether each revision improves the project, rather than changing decisions by taste alone." },
  { axis: "Action", text: "I can name the single most important thing to change in the next revision." },
];

const labels = ["Not at all", "Mostly no", "Somewhat", "Mostly yes", "Definitely"];

const korean: Record<string, string> = {
  "Purpose": "목적",
  "I can explain in one sentence who this video is for and what should change for them after watching it.": "누가 이 영상을 보고 어떻게 달라지길 바라는지 한 문장으로 설명할 수 있다.",
  "Core": "핵심",
  "There is one thing the audience absolutely needs to remember.": "관객이 꼭 기억해야 할 한 가지가 있다.",
  "Audience": "관객",
  "I make decisions based on what the target audience needs, not only on what I want to show.": "보여주고 싶은 것과 함께 관객이 필요로 하는 것을 고려한다.",
  "Structure": "구조",
  "The opening, development, and ending each have a clear role, and there is a reason for the order of scenes.": "도입과 전개, 결말의 역할이 분명하고 장면의 순서에 이유가 있다.",
  "Focus": "집중",
  "I can remove explanations, scenes, or repetition that are not necessary to preserve the meaning.": "의미를 유지하면서 불필요한 설명과 장면, 반복을 덜어낼 수 있다.",
  "Emotion": "감정",
  "I know where the audience should become curious, tense, moved, or emotionally engaged.": "관객이 어디서 궁금해하고 긴장하거나 감동할지 알고 있다.",
  "Evidence": "근거",
  "The video shows ideas through scenes, people, examples, or actions instead of relying only on explanation.": "설명에만 기대지 않고 장면과 인물, 사례와 행동으로 보여준다.",
  "Rhythm": "리듬",
  "I adjust pacing to the amount of information and emotional change, rather than simply making the video faster.": "정보량과 감정 변화에 맞춰 편집 속도를 조절한다.",
  "Finish": "완성",
  "I have a clear standard for whether each revision improves the project, rather than changing decisions by taste alone.": "수정할 때마다 영상이 나아졌는지 판단할 기준이 있다.",
  "Action": "수정",
  "I can name the single most important thing to change in the next revision.": "다음 편집에서 가장 먼저 바꿀 한 가지를 말할 수 있다."
};

export default function DiagnosisPage() {
  const ko = useKorean();
  const local = (value: string) => ko ? korean[value] ?? value : value;
  const [answers, setAnswers] = useState<number[]>(Array(questions.length).fill(0));
  const [submitted, setSubmitted] = useState(false);
  const completed = answers.filter(Boolean).length;
  const score = answers.reduce((sum, value) => sum + value, 0);

  const priority = useMemo(() => {
    const scored = questions.map((question, index) => ({ ...question, value: answers[index] }));
    const minimum = Math.min(...scored.map((item) => item.value));
    const tied = scored.filter((item) => item.value === minimum);
    const hasClearPriority = tied.length <= 2;

    return {
      tied,
      hasClearPriority,
      focus: hasClearPriority ? tied.map((item) => item.axis).join(", ") : "No single priority area",
    };
  }, [answers]);

  if (submitted) {
    const level = score >= 42
      ? (ko ? "판단 기준이 비교적 명확합니다." : "Your decision criteria are relatively clear.")
      : score >= 30
        ? (ko ? "방향은 잡혔지만 우선순위를 정리할 필요가 있습니다." : "You have direction, but your priorities need sharpening.")
        : (ko ? "명확한 기준보다 직감에 의존하고 있을 수 있습니다." : "Your project may be relying more on instinct than explicit criteria.");

    return (
      <section className="shell result-wrap">
        <p className="eyebrow">{ko ? "진단 결과" : "YOUR RESULT"}</p>

        <div className="score-card">
          <span>{ko ? "편집 판단 기준의 명확성" : "Decision clarity snapshot"}</span>
          <strong>{score}<small>/50</small></strong>
          <h1>{level}</h1>
          <p>{ko ? "현재 편집 판단 기준이 얼마나 분명한지 돌아보는 자가 진단입니다. 영상의 완성도를 평가하지 않습니다." : "This is a self-check, not a quality rating. It reflects how clearly your current project decisions are defined."}</p>
        </div>

        <div className="result-grid">
          <div className="result-panel">
            <p className="panel-label">{ko ? "우선 점검할 항목" : "Priority areas"}</p>
            {priority.hasClearPriority ? (
              priority.tied.map((item) => (
                <div className="weak-item" key={item.axis}>
                  <strong>{local(item.axis)}</strong>
                  <p>{local(item.text)}</p>
                </div>
              ))
            ) : (
              <div className="weak-item">
                <strong>{ko ? "우선순위가 뚜렷한 항목이 없습니다." : "No single priority area stands out."}</strong>
                <p>{ko ? "여러 항목이 동점입니다. 앞에 나온 항목이 가장 취약하다고 단정하지 말고 전체 흐름을 살펴보세요." : "Several areas scored equally. Treat this as a broad signal rather than assuming the first items are your weakest points."}</p>
              </div>
            )}
          </div>

          <div className="result-panel accent-panel">
            <p className="panel-label">{ko ? "결과 해석" : "What this result can tell you"}</p>
            <h2>{ko ? "점수가 가장 낮은 항목이 영상에서 가장 부족한 부분이라는 뜻은 아닙니다." : "Your lowest-scoring area is not necessarily the worst part of the video."}</h2>
            <p>{ko ? "현재 판단 기준이 가장 모호한 부분입니다." : "It is the area where your decision criteria are least clear right now."}</p>
          </div>
        </div>

        <div className="result-grid">
          <div className="result-panel">
            <p className="panel-label">{ko ? "진단의 한계" : "What this result cannot tell you"}</p>
            <h2>{ko ? "어떤 장면을 덜어내고 무엇을 남길지, 어디부터 고칠지는 실제 영상을 봐야 알 수 있습니다." : "It cannot tell you which scene to cut, which idea to protect, or what to change first without seeing the actual project."}</h2>
            <p>{ko ? "전문가 리뷰는 여기서 시작합니다." : "That is where professional review begins."}</p>
          </div>

          <div className="result-panel accent-panel">
            <p className="panel-label">{ko ? "지금 해볼 일" : "Smallest useful next step"}</p>
            <h2>
              {priority.hasClearPriority
                ? (ko ? "가장 낮은 항목을 기준으로 잘 맞는 장면과 어긋나는 장면을 하나씩 찾아보세요." : "Choose your lowest-scoring area. Find one scene that supports it and one scene that works against it.")
                : (ko ? "편집할 때 가장 망설였던 항목을 골라 두 장면에 적용해 보세요." : "Choose one area that feels most uncertain in the actual edit and test it against two real scenes.")}
            </h2>
            <p>{ko ? "판단이 어렵다면 영상을 보내주세요. 핵심 문제와 잘된 부분을 짚고 수정 순서를 제안합니다." : "If that answer is still unclear, send me the project and I’ll identify the core problem, what is already working, and the revision order I would recommend."}</p>
          </div>
        </div>

        <div className="button-row centered">
          <Link className="button primary" href={"/consult?score=" + score + "&focus=" + encodeURIComponent(priority.focus)}>
            {ko ? "영상 리뷰 문의하기" : "Have me review the actual project"}
          </Link>
          <button className="button secondary" onClick={() => setSubmitted(false)}>{ko ? "답변 다시 보기" : "Review my answers"}</button>
        </div>
      </section>
    );
  }

  return (
    <section className="shell diagnosis-wrap">
      <div className="diagnosis-head">
        <div>
          <p className="eyebrow">{ko ? "무료 진단" : "FREE PROJECT CHECK"}</p>
          <h1>{ko ? "영상 편집 판단 기준 점검" : "Video Project Decision Check"}</h1>
          <p>{ko ? "지금 편집 중인 영상의 판단 기준이 얼마나 분명한지 확인해 보세요." : "This is not a quality score. It checks whether your project has clear decision criteria."}</p>
        </div>
        <div className="progress-copy">{completed} / {questions.length}</div>
      </div>

      <div className="progress"><span style={{ width: (completed * 10) + "%" }} /></div>

      <div className="question-list">
        {questions.map((question, index) => (
          <fieldset className="question-card" key={question.axis}>
            <legend><span>{String(index + 1).padStart(2, "0")}</span><strong>{local(question.axis)}</strong></legend>
            <p>{local(question.text)}</p>
            <p className="scale-key">{ko ? "1 = 전혀 아니다 · 5 = 매우 그렇다" : "1 = Not at all · 5 = Definitely"}</p>
            <div className="scale" role="radiogroup" aria-label={local(question.axis) + (ko ? " 점수" : " score")}>
              {labels.map((label, labelIndex) => {
                const value = labelIndex + 1;
                return (
                  <label className={answers[index] === value ? "selected" : ""} key={label}>
                    <input
                      type="radio"
                      name={"question-" + index}
                      value={value}
                      checked={answers[index] === value}
                      onChange={() => setAnswers((current) => current.map((item, i) => i === index ? value : item))}
                    />
                    <b>{value}</b><span>{ko ? ["전혀 아니다","아니다","보통","그렇다","매우 그렇다"][labelIndex] : label}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>

      <button
        className="button primary submit-button"
        disabled={completed !== questions.length}
        onClick={() => { setSubmitted(true); window.scrollTo({ top: 0, behavior: "smooth" }); }}
      >
        {completed === questions.length ? (ko ? "결과 보기" : "View my result") : (questions.length - completed) + (ko ? "문항 남음" : " questions remaining")}
      </button>
    </section>
  );
}
