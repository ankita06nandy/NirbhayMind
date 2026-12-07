import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft, BookOpen, CalendarDays, Check, ChevronLeft, ChevronRight,
  CircleHelp, Clock3, Heart, Pause, Play, Plus, Search, Sparkles,
  Trash2, Wind, X
} from "lucide-react";
import "./WellnessHub.css";

const MOODS = [
  { label: "Very Low", emoji: "😔", tone: "very-low" },
  { label: "Low", emoji: "😕", tone: "low" },
  { label: "Okay", emoji: "😐", tone: "okay" },
  { label: "Good", emoji: "🙂", tone: "good" },
  { label: "Very Good", emoji: "😊", tone: "very-good" },
];

const FAQS = [
  { category: "Getting started", question: "What is NirbhayMind?", answer: "NirbhayMind is a support and well-being platform designed to help you access information, reflect on how you are feeling, and find routes to support. It does not replace a qualified mental-health professional or emergency services." },
  { category: "Getting started", question: "How do I use the Mood Calendar?", answer: "Complete a Mood Check to add a check-in. Your saved check-ins appear on the calendar. Select a day to review the information recorded for that date." },
  { category: "Privacy & safety", question: "Who can see my journal entries?", answer: "Journal entries in this version are stored in this browser on this device. They are not synced to the NirbhayMind server. Anyone with access to this browser profile or device may be able to view them, so avoid saving information that could put you at risk." },
  { category: "Privacy & safety", question: "Is my mood score a diagnosis?", answer: "No. A mood check-in is a self-reflection tool, not a clinical assessment or diagnosis. Scores and trends should not be used as a substitute for professional advice." },
  { category: "Using NirbhayMind", question: "Can I edit or delete a journal entry?", answer: "Yes. Open Notes & Journal, choose an entry to edit, or use the delete control. Deleting an entry removes it from this browser's saved journal." },
  { category: "Using NirbhayMind", question: "What if a breathing exercise feels uncomfortable?", answer: "Stop the exercise and return to your natural breathing. Never force a breath or hold. You can keep your eyes open, sit comfortably, and skip any technique that does not feel right." },
  { category: "Support", question: "What should I do if I need urgent help?", answer: "If you or someone else is in immediate danger, contact local emergency services or a trusted person who can help right now. You can also use the Resources & Help section to find the support options configured for your location." },
  { category: "Support", question: "Does the AI chatbot replace a counsellor?", answer: "No. The chatbot can help with general information and navigation, but it is not a counsellor, clinician, or emergency response service. Reach out to a qualified professional for personal care." }
];

const PROMPTS = [
  "What felt heavy today, and what helped me get through it?",
  "What is one small thing I did for myself today?",
  "What do I wish someone understood about how I feel?",
  "What is one thing I am grateful for right now?"
];

const ROUTINES = {
  box: { name: "Box breathing", detail: "A steady, even-paced breathing pattern", phases: [{ label: "Breathe in", seconds: 4 }, { label: "Hold", seconds: 4 }, { label: "Breathe out", seconds: 4 }, { label: "Hold", seconds: 4 }] },
  relax: { name: "Gentle 4–6 breathing", detail: "A softer rhythm with a slightly longer exhale", phases: [{ label: "Breathe in", seconds: 4 }, { label: "Breathe out", seconds: 6 }] },
  natural: { name: "Mindful breathing", detail: "Notice your natural breath without changing it", phases: [{ label: "Breathe naturally", seconds: 5 }] }
};

function localDateKey(date) {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
}

function checkinDateKey(checkIn) {
  const raw = String(checkIn.date || "").trim();
  const isoDate = raw.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (isoDate) {
    return [isoDate[1], isoDate[2].padStart(2, "0"), isoDate[3].padStart(2, "0")].join("-");
  }
  const parts = raw.split(/[/-]/).map(Number);
  if (parts.length === 3 && parts.every(Number.isFinite)) {
    const [first, second, third] = parts;
    const year = third < 100 ? 2000 + third : third;
    const day = first > 12 ? first : second;
    const month = first > 12 ? second : first;
    const parsed = new Date(year, month - 1, day);
    if (parsed.getFullYear() === year && parsed.getMonth() === month - 1 && parsed.getDate() === day) {
      return localDateKey(parsed);
    }
  }
  const localId = String(checkIn.id || "").match(/^LOCAL-(\d+)$/);
  return localId ? localDateKey(new Date(Number(localId[1]))) : "";
}

function readEntries(storageKey) {
  try {
    const parsed = JSON.parse(localStorage.getItem(storageKey) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function MoodCalendar({ checkIns }) {
  const [month, setMonth] = useState(() => new Date(new Date().getFullYear(), new Date().getMonth(), 1));
  const [selectedDay, setSelectedDay] = useState(localDateKey(new Date()));
  const entriesByDay = useMemo(() => {
    const grouped = {};
    checkIns.forEach((entry) => {
      const key = checkinDateKey(entry);
      if (key) (grouped[key] ||= []).push(entry);
    });
    return grouped;
  }, [checkIns]);
  const firstWeekday = new Date(month.getFullYear(), month.getMonth(), 1).getDay();
  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const selectedEntries = entriesByDay[selectedDay] || [];
  const selectedDate = new Date(selectedDay + "T12:00:00");
  const monthLabel = month.toLocaleDateString(undefined, { month: "long", year: "numeric" });

  return (
    <div className="wh-card">
      <div className="wh-calendar-head">
        <div><p className="wh-eyebrow">YOUR MOOD HISTORY</p><h2>{monthLabel}</h2></div>
        <div className="wh-month-controls">
          <button aria-label="Previous month" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))}><ChevronLeft /></button>
          <button aria-label="Next month" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}><ChevronRight /></button>
        </div>
      </div>
      <div className="wh-calendar-grid" role="grid" aria-label={monthLabel}>
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => <span className="wh-weekday" key={day}>{day}</span>)}
        {Array.from({ length: firstWeekday }, (_, i) => <span className="wh-day-empty" key={"empty-" + i} />)}
        {Array.from({ length: daysInMonth }, (_, i) => {
          const date = new Date(month.getFullYear(), month.getMonth(), i + 1);
          const key = localDateKey(date);
          const records = entriesByDay[key] || [];
          const mood = records[records.length - 1]?.answers?.mood;
          const moodInfo = MOODS.find((item) => item.label === mood);
          return <button key={key} className={`wh-day ${selectedDay === key ? "selected" : ""} ${moodInfo ? "has-mood " + moodInfo.tone : ""}`} onClick={() => setSelectedDay(key)} aria-label={date.toDateString() + (mood ? ", mood " + mood : "")}>
            <span>{i + 1}</span>{moodInfo && <small>{moodInfo.emoji}</small>}{records.length > 1 && <i />}
          </button>;
        })}
      </div>
      <div className="wh-mood-legend">{MOODS.map((mood) => <span key={mood.label}>{mood.emoji} {mood.label}</span>)}</div>
      <div className="wh-selected-day">
        <h3>{selectedDate.toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</h3>
        {selectedEntries.length ? selectedEntries.map((entry, index) => <div className="wh-checkin-record" key={entry.id || index}>
          <div><strong>{MOODS.find((m) => m.label === entry.answers?.mood)?.emoji || "🌿"} {entry.answers?.mood || "Mood check-in"}</strong><span>{entry.time || "Time not recorded"}</span></div>
          <p>Well-being score: {entry.score ?? "—"}/100 · {entry.risk || "No risk label"}</p>
          {entry.answers && <small>Stress: {entry.answers.stress || "—"} · Anxiety: {entry.answers.anxiety || "—"} · Sleep: {entry.answers.sleep || "—"}</small>}
        </div>) : <p className="wh-muted">No mood check-in saved for this day. You can add one from Mood Check.</p>}
      </div>
      <p className="wh-disclaimer">Your calendar reflects the check-ins recorded in your NirbhayMind account. It is a reflection tool, not a diagnosis.</p>
    </div>
  );
}

function Journal({ userId }) {
  const storageKey = "nirbhaymind_journal_" + userId;
  const [entries, setEntries] = useState(() => readEntries(storageKey));
  const [activeId, setActiveId] = useState(null);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(entries));
  }, [entries, storageKey]);

  const filtered = entries.filter((entry) => (entry.title + " " + entry.body).toLowerCase().includes(search.toLowerCase()));
  const resetEditor = () => { setActiveId(null); setTitle(""); setBody(""); };
  const startNew = () => { resetEditor(); setActiveId("new"); };
  const editEntry = (entry) => { setActiveId(entry.id); setTitle(entry.title); setBody(entry.body); setPrompt(""); };
  const saveEntry = (event) => {
    event.preventDefault();
    if (!body.trim()) return;
    const now = new Date().toISOString();
    if (activeId && activeId !== "new") {
      setEntries((current) => current.map((entry) => entry.id === activeId ? { ...entry, title: title.trim() || "Untitled note", body: body.trim(), updatedAt: now } : entry));
    } else {
      setEntries((current) => [{ id: window.crypto?.randomUUID?.() || String(Date.now()), title: title.trim() || "Untitled note", body: body.trim(), createdAt: now, updatedAt: now }, ...current]);
    }
    resetEditor();
  };
  const deleteEntry = (id) => {
    if (window.confirm("Delete this journal entry from this device?")) {
      setEntries((current) => current.filter((entry) => entry.id !== id));
      if (activeId === id) resetEditor();
    }
  };

  return <div className="wh-journal-layout">
    <section className="wh-card wh-journal-editor">
      <div className="wh-section-heading"><div><p className="wh-eyebrow">A SPACE THAT IS YOURS</p><h2>{activeId ? (activeId === "new" ? "New journal entry" : "Edit entry") : "Notes & journal"}</h2></div><BookOpen /></div>
      {!activeId ? <>
        <p className="wh-muted">Write freely. You do not need to make sense of everything right now.</p>
        <button className="wh-primary" onClick={startNew}><Plus size={17} /> Write something</button>
        <div className="wh-prompts"><strong>Need a little inspiration?</strong>{PROMPTS.map((item) => <button key={item} onClick={() => { setBody(item + "\n\n"); setActiveId("new"); }}>{item}</button>)}</div>
      </> : <form onSubmit={saveEntry} className="wh-editor-form">
        <label>Title<input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Give this entry a title (optional)" maxLength={100} /></label>
        <label>Your thoughts<textarea value={body} onChange={(event) => setBody(event.target.value)} placeholder="Start wherever you are..." rows={9} maxLength={10000} autoFocus /></label>
        <div className="wh-editor-actions"><button type="button" className="wh-secondary" onClick={resetEditor}>Cancel</button><button className="wh-primary" type="submit" disabled={!body.trim()}><Check size={17} /> Save entry</button></div>
      </form>}
      <p className="wh-privacy-note">🔒 Saved only in this browser on this device. This is not encrypted or synced. Avoid storing details that could put you at risk if someone accesses your device.</p>
    </section>
    <section className="wh-card wh-entry-list">
      <div className="wh-section-heading"><div><p className="wh-eyebrow">YOUR REFLECTIONS</p><h2>Past entries</h2></div><span className="wh-count">{entries.length}</span></div>
      <label className="wh-search"><Search size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search your notes" /></label>
      {filtered.length ? filtered.map((entry) => <article className="wh-entry" key={entry.id}>
        <button className="wh-entry-open" onClick={() => editEntry(entry)}><strong>{entry.title}</strong><span>{new Date(entry.updatedAt || entry.createdAt).toLocaleDateString()}</span><p>{entry.body}</p></button>
        <button className="wh-icon-button wh-delete" aria-label={"Delete " + entry.title} onClick={() => deleteEntry(entry.id)}><Trash2 size={16} /></button>
      </article>) : <div className="wh-empty"><BookOpen size={28} /><p>{search ? "No entries match your search." : "Your journal is waiting for its first entry."}</p></div>}
    </section>
  </div>;
}

function Breathing() {
  const [routineKey, setRoutineKey] = useState("box");
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const routine = ROUTINES[routineKey];
  const cycleLength = routine.phases.reduce((sum, phase) => sum + phase.seconds, 0);
  const position = elapsed % cycleLength;
  let cursor = 0;
  const phase = routine.phases.find((item) => {
    cursor += item.seconds;
    return position < cursor;
  }) || routine.phases[0];
  const phaseIndex = routine.phases.findIndex((item) => item === phase);
  const phaseStart = routine.phases.slice(0, phaseIndex).reduce((sum, item) => sum + item.seconds, 0);
  const phaseProgress = (position - phaseStart) / phase.seconds;

  useEffect(() => {
    if (!running) return undefined;
    const timer = window.setInterval(() => setElapsed((value) => value + 1), 1000);
    return () => window.clearInterval(timer);
  }, [running]);

  const reset = () => { setRunning(false); setElapsed(0); };
  const circleScale = phase.label === "Breathe in" ? 0.82 + phaseProgress * 0.18 : phase.label === "Breathe out" ? 1 - phaseProgress * 0.18 : 1;

  return <div className="wh-card wh-breathing">
    <div className="wh-section-heading"><div><p className="wh-eyebrow">TAKE A GENTLE PAUSE</p><h2>Find your breathing rhythm</h2><p className="wh-muted">Choose a pace that feels comfortable. You can stop at any time.</p></div><Wind /></div>
    <div className="wh-routine-options">{Object.entries(ROUTINES).map(([key, item]) => <button key={key} className={routineKey === key ? "active" : ""} onClick={() => { setRoutineKey(key); reset(); }}><strong>{item.name}</strong><span>{item.detail}</span></button>)}</div>
    <div className="wh-breath-stage">
      <div className="wh-breath-orbit"><div className={`wh-breath-circle ${running ? "moving" : ""}`} style={{ "--breath-scale": circleScale }}><span>{running ? phase.label : "Ready when you are"}</span><small>{running ? Math.max(1, phase.seconds - Math.floor(position - phaseStart)) + " sec" : "Follow your own pace"}</small></div></div>
      <div className="wh-breath-time"><Clock3 size={16} /> {Math.floor(elapsed / 60)}:{String(elapsed % 60).padStart(2, "0")} elapsed</div>
      <div className="wh-breath-controls"><button className="wh-primary" onClick={() => setRunning((value) => !value)}>{running ? <Pause size={18} /> : <Play size={18} />}{running ? "Pause" : elapsed ? "Resume" : "Begin"}</button><button className="wh-secondary" onClick={reset}><X size={17} /> Reset</button></div>
    </div>
    <p className="wh-disclaimer">If you feel dizzy, breathless, anxious, or uncomfortable, stop and breathe normally. Do not force your breath or hold it longer than feels comfortable.</p>
  </div>;
}

function FAQ() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [openQuestion, setOpenQuestion] = useState(0);
  const categories = ["All", ...new Set(FAQS.map((item) => item.category))];
  const visible = FAQS.filter((item) => (category === "All" || item.category === category) && (item.question + " " + item.answer).toLowerCase().includes(query.toLowerCase()));
  return <div className="wh-card wh-faq">
    <div className="wh-section-heading"><div><p className="wh-eyebrow">HERE WHEN YOU NEED US</p><h2>Frequently asked questions</h2><p className="wh-muted">Clear answers about using NirbhayMind.</p></div><CircleHelp /></div>
    <label className="wh-search"><Search size={18} /><input value={query} onChange={(event) => { setQuery(event.target.value); setOpenQuestion(-1); }} placeholder="Search questions..." /></label>
    <div className="wh-faq-categories">{categories.map((item) => <button key={item} className={category === item ? "active" : ""} onClick={() => { setCategory(item); setOpenQuestion(0); }}>{item}</button>)}</div>
    <div className="wh-faq-list">{visible.length ? visible.map((item, index) => <article className="wh-faq-item" key={item.question}>
      <button onClick={() => setOpenQuestion(openQuestion === index ? -1 : index)} aria-expanded={openQuestion === index}><span>{item.question}</span><span>{openQuestion === index ? "−" : "+"}</span></button>
      {openQuestion === index && <p>{item.answer}</p>}
      <small>{item.category}</small>
    </article>) : <div className="wh-empty"><Search size={26} /><p>No questions found. Try another search.</p></div>}</div>
    <p className="wh-disclaimer">For urgent or personal support, use the Resources & Help section or contact local emergency services if someone is in immediate danger.</p>
  </div>;
}

export default function WellnessHub({ checkIns = [], userId, onBack, initialTab = "calendar" }) {
  const [tab, setTab] = useState(initialTab);
  const tabs = [
    { id: "calendar", label: "Mood calendar", icon: CalendarDays },
    { id: "journal", label: "Notes & journal", icon: BookOpen },
    { id: "breathing", label: "Breathe", icon: Wind },
    { id: "faq", label: "FAQs", icon: CircleHelp }
  ];
  return <main className="wh-page">
    <header className="wh-header"><button className="wh-back" onClick={onBack}><ArrowLeft size={18} /> Dashboard</button><div><p className="wh-eyebrow">NIRBHAYMIND WELLNESS SPACE</p><h1>A little space for you</h1><p>Pause, reflect, and find the support you need.</p></div><div className="wh-header-mark"><Heart size={25} /></div></header>
    <nav className="wh-tabs" aria-label="Wellness features">{tabs.map(({ id, label, icon: Icon }) => <button key={id} className={tab === id ? "active" : ""} onClick={() => setTab(id)}><Icon size={18} /><span>{label}</span></button>)}</nav>
    {tab === "calendar" && <MoodCalendar checkIns={checkIns} />}
    {tab === "journal" && <Journal userId={userId} />}
    {tab === "breathing" && <Breathing />}
    {tab === "faq" && <FAQ />}
    <footer className="wh-footer"><Sparkles size={15} /> Small steps count. Take what helps, leave what doesn't.</footer>
  </main>;
}
