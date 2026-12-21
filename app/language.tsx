"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

const Korean = createContext(true);
const Choose = createContext<(lang: string) => void>(() => {});
const preference = "cuttru.language";
export function useKorean() { return useContext(Korean); }

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [ko, setKo] = useState(true);
  useEffect(() => {
    try { setKo(localStorage.getItem(preference) !== "en"); }
    catch { /* Storage can be blocked in private browsing. */ }
  }, []);
  function change(lang: string) {
    setKo(lang === "ko");
    try { localStorage.setItem(preference, lang); } catch { /* Session only. */ }
  }
  useEffect(() => { document.documentElement.lang = ko ? "ko" : "en"; }, [ko]);
  return <Choose.Provider value={change}><Korean.Provider value={ko}>{children}</Korean.Provider></Choose.Provider>;
}

export function T({ kr, en }: { kr: ReactNode; en: ReactNode }) {
  return <>{useKorean() ? kr : en}</>;
}

export function LanguageSwitch() {
  const ko = useKorean();
  const change = useContext(Choose);
  return (
    <div className="language-switch" role="group" aria-label={ko ? "언어 선택" : "Language"}>
      {["ko", "en"].map(lang => (
        <button type="button" key={lang} lang={lang}
          aria-label={lang === "ko" ? "한국어" : "English"}
          aria-pressed={ko === (lang === "ko")}
          onClick={() => change(lang)}>
          {lang === "ko" ? "KR" : "EN"}
        </button>
      ))}
    </div>
  );
}
