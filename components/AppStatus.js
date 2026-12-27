"use client";
// Application status badge (open now / opens soon / next deadline / passed), computed on the visitor's today.
import { useEffect, useState } from "react";
import { appStatus, STATUS_TEXT } from "../lib/appStatus";
import { fmtDate } from "./ScholarshipParts";

export function useToday() {
  const [today, setToday] = useState(null);
  useEffect(() => setToday(new Date().toISOString().slice(0, 10)), []);
  return today;
}

export function statusLine(st, lang) {
  if (!st) return null;
  const t = STATUS_TEXT[lang];
  const est = st.est ? ` (${t.est})` : "";
  if (st.s === "rolling") return { cls: "open", label: t.rolling, more: t.rollingMore };
  if (st.s === "open") return { cls: "open", label: t.open, more: `${t.until(fmtDate(st.d, lang))}${est}` };
  if (st.s === "soon" || st.s === "later") return { cls: st.s, label: t[st.s], more: `${t.opens(fmtDate(st.o, lang))}${est}` };
  if (st.s === "next") return { cls: "next", label: t.next, more: `${fmtDate(st.d, lang)}${est}` };
  return { cls: "closed", label: t.closed, more: "" };
}

export default function AppStatus({ dates, roll = false, lang, big = false }) {
  const today = useToday();
  if (!today) return null;
  const line = statusLine(appStatus(dates, today, roll), lang);
  if (!line) return null;
  return (
    <span className={`app-st app-st-${line.cls}${big ? " big" : ""}`}>
      <b>{line.label}</b>{line.more && <> <span>{line.more}</span></>}
    </span>
  );
}
