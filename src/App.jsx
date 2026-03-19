import { useState, useEffect } from "react";

const WEEK_PLAN = [
  {
    week: 1, title: "DSA Foundation", subtitle: "Arrays · Strings · Sliding Window · Binary Search", color: "#3b82f6",
    days: [
      { day: "Mon", task: "Arrays, Strings, HashMap — 5 LeetCode Easy" },
      { day: "Tue", task: "Arrays & Strings continued — 5 Easy/Medium" },
      { day: "Wed", task: "Sliding Window patterns — 5 problems" },
      { day: "Thu", task: "Two Pointers patterns — 5 problems" },
      { day: "Fri", task: "Binary Search — all variants — 5 problems" },
      { day: "Sat", task: "Binary Search continued + revision" },
      { day: "Sun", task: "Mock yourself on Week 1 topics" },
    ]
  },
  {
    week: 2, title: "DSA Level Up", subtitle: "Linked Lists · Stacks · Queues · Trees", color: "#8b5cf6",
    days: [
      { day: "Mon", task: "Linked Lists — reverse, merge, detect cycle" },
      { day: "Tue", task: "Linked Lists continued — 5 problems" },
      { day: "Wed", task: "Stacks — monotonic stack patterns" },
      { day: "Thu", task: "Queues & Deques — 5 problems" },
      { day: "Fri", task: "Trees — BFS, DFS, height, diameter" },
      { day: "Sat", task: "Trees continued — 5 problems" },
      { day: "Sun", task: "Mock interview on Week 1+2 topics" },
    ]
  },
  {
    week: 3, title: "System Design", subtitle: "RADIO Framework · HLD · LLD · Architecture", color: "#10b981",
    days: [
      { day: "Mon", task: "Learn RADIO framework — Requirements, API, Data, Internal, Others" },
      { day: "Tue", task: "Design: URL Shortener" },
      { day: "Wed", task: "Design: Notification System" },
      { day: "Thu", task: "Design: Kafka-based Event Pipeline" },
      { day: "Fri", task: "Design: Ride-sharing backend like Grab" },
      { day: "Sat", task: "Read DDIA: Ch 1, 5, 7, 11" },
      { day: "Sun", task: "Polish how you communicate design decisions" },
    ]
  },
  {
    week: 4, title: "DSA Hard + Java Depth", subtitle: "Graphs · DP · Concurrency · JVM Internals", color: "#f59e0b",
    days: [
      { day: "Mon", task: "Graphs — BFS, DFS — 5 problems" },
      { day: "Tue", task: "Graphs — Dijkstra, union-find — 5 problems" },
      { day: "Wed", task: "DP — Top 15 patterns only" },
      { day: "Thu", task: "DP continued + Heaps & Priority Queues" },
      { day: "Fri", task: "Java Concurrency — CompletableFuture, ReentrantLock" },
      { day: "Sat", task: "JVM internals — GC, memory model" },
      { day: "Sun", task: "Spring Boot internals — Bean lifecycle, @Transactional" },
    ]
  },
  {
    week: 5, title: "Behavioral + Resume", subtitle: "STAR Stories · Resume Upgrade · GitHub", color: "#ef4444",
    days: [
      { day: "Mon", task: "Write 5 STAR stories — system design, conflict, failure" },
      { day: "Tue", task: "Write 5 more STAR stories — mentoring, complexity, innovation" },
      { day: "Wed", task: "Upgrade every resume bullet (use the Resume AI tab!)" },
      { day: "Thu", task: "Create GitHub profile — push 1-2 public projects" },
      { day: "Fri", task: "Research top 5 target companies deeply" },
      { day: "Sat", task: "Practice behavioral Q&A out loud — record yourself" },
      { day: "Sun", task: "Finalize resume — get peer review" },
    ]
  },
  {
    week: 6, title: "Full Mock Interviews", subtitle: "DSA Mocks · System Design Mocks · Apply", color: "#06b6d4",
    days: [
      { day: "Mon", task: "Mock DSA interview on Pramp.com" },
      { day: "Tue", task: "Mock DSA interview — 2nd session" },
      { day: "Wed", task: "Mock System Design — record and review" },
      { day: "Thu", task: "Mock Behavioral round — practice with friend/mirror" },
      { day: "Fri", task: "Apply to 15 companies — tailored resumes" },
      { day: "Sat", task: "Research each company's engineering blog" },
      { day: "Sun", task: "REST. You've earned it. 🎯" },
    ]
  }
];

const DESIGN_QUESTIONS = [
  "Design a real-time notification system for 10 million users",
  "Design a Kafka-based event processing pipeline for an e-commerce platform",
  "Design a URL shortener like bit.ly at scale",
  "Design a ride-sharing service like Grab or Uber",
  "Design a distributed cache system like Redis",
  "Design a scalable payment processing system",
  "Design an API rate limiter for a public REST API",
  "Design a message queue system from scratch",
  "Design a live leaderboard for a gaming platform",
  "Design a distributed job scheduler like Netflix Conductor",
];

const COMPANIES = [
  { name: "Grab", location: "Singapore", flag: "🇸🇬" },
  { name: "Atlassian", location: "Sydney / Singapore", flag: "🇦🇺" },
  { name: "Sea Group / Shopee", location: "Singapore", flag: "🇸🇬" },
  { name: "Xero", location: "Australia", flag: "🇦🇺" },
  { name: "Careem", location: "Dubai", flag: "🇦🇪" },
  { name: "Noon", location: "Dubai", flag: "🇦🇪" },
  { name: "Zühlke Engineering", location: "Switzerland", flag: "🇨🇭" },
  { name: "DBS Bank", location: "Singapore", flag: "🇸🇬" },
  { name: "Canva", location: "Sydney", flag: "🇦🇺" },
  { name: "REA Group", location: "Melbourne", flag: "🇦🇺" },
];

const LS_KEY = "pratik-war-room-v2";
const LS_API  = "pratik-war-room-apikey";

const callClaude = async (userPrompt, systemPrompt, apiKey) => {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-api-key": apiKey, "anthropic-version": "2023-06-01", "anthropic-dangerous-direct-browser-access": "true" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      system: systemPrompt,
      messages: [{ role: "user", content: userPrompt }],
    }),
  });
  const data = await res.json();
  if (data.error) throw new Error(data.error.message);
  return data.content?.[0]?.text || "";
};

export default function App() {
  const [tab, setTab]           = useState("journey");
  const [checked, setChecked]   = useState({});
  const [apiKey, setApiKey]     = useState("");
  const [apiSaved, setApiSaved] = useState(false);
  const [showKey, setShowKey]   = useState(false);

  const [bullet, setBullet]         = useState("");
  const [bullets, setBullets]       = useState([]);
  const [bulletLoading, setBulletLoading] = useState(false);
  const [bulletErr, setBulletErr]   = useState("");

  const [qIdx, setQIdx]           = useState(0);
  const [answer, setAnswer]       = useState("");
  const [feedback, setFeedback]   = useState("");
  const [designLoading, setDesignLoading] = useState(false);

  const [company, setCompany]         = useState(null);
  const [companyInfo, setCompanyInfo] = useState("");
  const [companyLoading, setCompanyLoading] = useState(false);

  const [report, setReport]           = useState("");
  const [reportLoading, setReportLoading] = useState(false);

  // Load from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(LS_KEY);
      if (saved) setChecked(JSON.parse(saved));
      const key = localStorage.getItem(LS_API);
      if (key) { setApiKey(key); setApiSaved(true); }
    } catch {}
  }, []);

  // Save progress
  useEffect(() => {
    if (Object.keys(checked).length === 0) return;
    try { localStorage.setItem(LS_KEY, JSON.stringify(checked)); } catch {}
  }, [checked]);

  const saveApiKey = () => {
    localStorage.setItem(LS_API, apiKey);
    setApiSaved(true);
  };
  const clearApiKey = () => {
    localStorage.removeItem(LS_API);
    setApiKey(""); setApiSaved(false);
  };

  const toggle = (w, d) => setChecked(p => ({ ...p, [`${w}-${d}`]: !p[`${w}-${d}`] }));
  const weekPct = (wi) => {
    const done = WEEK_PLAN[wi].days.filter((_, di) => checked[`${wi}-${di}`]).length;
    return Math.round((done / WEEK_PLAN[wi].days.length) * 100);
  };
  const totalDone = Object.values(checked).filter(Boolean).length;
  const totalTasks = WEEK_PLAN.reduce((a, w) => a + w.days.length, 0);
  const totalPct = Math.round((totalDone / totalTasks) * 100);

  const requireKey = () => {
    if (!apiSaved || !apiKey) { setTab("settings"); return false; }
    return true;
  };

  const upgradeBullet = async () => {
    if (!requireKey() || !bullet.trim()) return;
    setBulletLoading(true); setBullets([]); setBulletErr("");
    try {
      const raw = await callClaude(
        `Rewrite this resume bullet into 3 stronger versions for a Senior Backend Engineer targeting Grab, Atlassian, Sea Group. Add metrics, impact, and senior-level language. Return ONLY a JSON array of 3 strings, no markdown.\n\nOriginal: "${bullet}"`,
        "You are an elite resume coach for senior software engineers. Return only a raw JSON array.", apiKey
      );
      const clean = raw.replace(/```json|```/g, "").trim();
      setBullets(JSON.parse(clean));
    } catch(e) { setBulletErr("Error: " + e.message); }
    setBulletLoading(false);
  };

  const evalDesign = async () => {
    if (!requireKey() || !answer.trim()) return;
    setDesignLoading(true); setFeedback("");
    try {
      const f = await callClaude(
        `System Design Question: "${DESIGN_QUESTIONS[qIdx]}"\n\nCandidate answer: "${answer}"\n\nEvaluate like a Staff Engineer interviewer. Score /10. Sections: Score | Strengths | Critical Gaps | What to Add. Be brutally specific.`,
        "You are a Staff Engineer conducting a system design interview. Be direct, specific, no fluff.", apiKey
      );
      setFeedback(f);
    } catch(e) { setFeedback("Error: " + e.message); }
    setDesignLoading(false);
  };

  const researchCompany = async (c) => {
    if (!requireKey()) return;
    setCompany(c); setCompanyLoading(true); setCompanyInfo("");
    try {
      const info = await callClaude(
        `Interview prep guide for ${c.name} (${c.location}) for a Senior Backend Java Engineer with 4.5 years — Spring Boot, Kafka, microservices, AWS. Cover: 1) Their tech stack 2) Interview process 3) What they look for 4) Salary range USD 5) Top 3 tips to stand out. Be specific.`,
        "You are an expert tech recruiter with deep knowledge of top tech companies globally.", apiKey
      );
      setCompanyInfo(info);
    } catch(e) { setCompanyInfo("Error: " + e.message); }
    setCompanyLoading(false);
  };

  const genReport = async () => {
    if (!requireKey()) return;
    setReportLoading(true); setReport("");
    const doneTasks = WEEK_PLAN.flatMap((w, wi) =>
      w.days.filter((_, di) => checked[`${wi}-${di}`]).map(d => `W${wi+1} ${d.day}: ${d.task}`)
    );
    try {
      const r = await callClaude(
        `Weekly progress report for Pratik — Senior Backend Engineer targeting Grab, Atlassian, Sea Group, Careem, Zühlke.\n\nProgress: ${totalDone}/${totalTasks} tasks (${totalPct}%).\nCompleted:\n${doneTasks.slice(0,25).join('\n')}\n\nGenerate: 1) Honest performance grade 2) What's going well 3) Risk areas 4) Focus for next 7 days 5) Motivational closer. Be mentor-like and direct.`,
        "You are a senior engineering mentor giving a no-nonsense weekly review.", apiKey
      );
      setReport(r);
    } catch(e) { setReport("Error: " + e.message); }
    setReportLoading(false);
  };

  const TABS = [
    { id: "journey",   icon: "🗓️", label: "6-Week Journey" },
    { id: "resume",    icon: "📄", label: "Resume AI" },
    { id: "design",    icon: "🏗️", label: "System Design" },
    { id: "companies", icon: "🏢", label: "Companies" },
    { id: "report",    icon: "📊", label: "Weekly Report" },
    { id: "settings",  icon: "⚙️", label: "Settings" },
  ];

  return (
    <div style={s.root}>
      {/* HEADER */}
      <div style={s.header}>
        <div>
          <div style={s.badge}>INTERVIEW WAR ROOM · PRATIK NIGHOT</div>
          <h1 style={s.h1}>6-Week Mission Control 🚀</h1>
          <p style={s.hsub}>Senior Backend Engineer → Dream Job · Dubai · Singapore · Australia · Switzerland</p>
        </div>
        <div style={s.ringWrap}>
          <svg viewBox="0 0 88 88" width={88} height={88}>
            <circle cx={44} cy={44} r={36} fill="none" stroke="#1e3a5f" strokeWidth={8}/>
            <circle cx={44} cy={44} r={36} fill="none" stroke="#3b82f6" strokeWidth={8}
              strokeDasharray={`${2*Math.PI*36*totalPct/100} ${2*Math.PI*36}`}
              strokeLinecap="round" transform="rotate(-90 44 44)"/>
            <text x={44} y={49} textAnchor="middle" fill="#f1f5f9" fontSize={17} fontWeight="800" fontFamily="monospace">{totalPct}%</text>
          </svg>
          <div style={s.ringLabel}>Overall</div>
        </div>
      </div>

      {/* TABS */}
      <div style={s.tabBar}>
        {TABS.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)}
            style={{ ...s.tabBtn, ...(tab === t.id ? s.tabActive : {}) }}>
            <span>{t.icon}</span> {t.label}
            {t.id === "settings" && !apiSaved && <span style={s.dot}/>}
          </button>
        ))}
      </div>

      <div style={s.body}>

        {/* ── SETTINGS ── */}
        {tab === "settings" && (
          <div>
            <SectionHead title="⚙️ Settings" sub="Add your Anthropic API key to power the AI features. It's stored only in your browser — never sent anywhere else." />
            <div style={s.card}>
              <Label>Anthropic API Key</Label>
              <p style={s.hint}>Get your key from <a href="https://console.anthropic.com/keys" target="_blank" rel="noreferrer" style={{ color:"#60a5fa" }}>console.anthropic.com/keys</a> — takes 2 minutes.</p>
              <div style={{ display:"flex", gap:10, marginBottom:14 }}>
                <input
                  type={showKey ? "text" : "password"}
                  placeholder="sk-ant-api03-..."
                  value={apiKey}
                  onChange={e => setApiKey(e.target.value)}
                  style={s.input}
                />
                <button onClick={() => setShowKey(!showKey)} style={s.copyBtn}>{showKey ? "Hide" : "Show"}</button>
              </div>
              <div style={{ display:"flex", gap:10 }}>
                <PrimaryBtn onClick={saveApiKey} disabled={!apiKey.trim()}>
                  {apiSaved ? "✅ Key Saved" : "Save Key"}
                </PrimaryBtn>
                {apiSaved && <SecondaryBtn onClick={clearApiKey}>Clear Key</SecondaryBtn>}
              </div>
              {apiSaved && <div style={s.successBadge}>✅ API key saved — all AI features are active!</div>}
            </div>
            <div style={s.card}>
              <Label>Your Progress</Label>
              <div style={s.statsRow}>
                {[
                  { n: totalDone,              l: "Tasks Done" },
                  { n: totalTasks - totalDone, l: "Remaining" },
                  { n: `${totalPct}%`,         l: "Progress" },
                  { n: WEEK_PLAN.filter((_, i) => weekPct(i) === 100).length, l: "Weeks ✓" },
                ].map((st, i) => (
                  <div key={i} style={s.statBox}>
                    <div style={s.statN}>{st.n}</div>
                    <div style={s.statL}>{st.l}</div>
                  </div>
                ))}
              </div>
              <SecondaryBtn onClick={() => { if(window.confirm("Reset ALL progress? This cannot be undone.")) { setChecked({}); localStorage.removeItem(LS_KEY); }}}>
                🗑️ Reset Progress
              </SecondaryBtn>
            </div>
          </div>
        )}

        {/* ── JOURNEY ── */}
        {tab === "journey" && (
          <div>
            <SectionHead title="Your 6-Week Battle Plan" sub="Click each day to mark done. Progress auto-saves to your browser." />
            {WEEK_PLAN.map((week, wi) => {
              const pct = weekPct(wi);
              return (
                <div key={wi} style={s.weekCard}>
                  <div style={s.weekTop}>
                    <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                      <div style={{ ...s.weekNum, background: week.color }}>{`W${week.week}`}</div>
                      <div>
                        <div style={s.weekTitle}>{week.title}</div>
                        <div style={s.weekSub}>{week.subtitle}</div>
                      </div>
                    </div>
                    <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                      <div style={s.barOuter}><div style={{ ...s.barFill, width:`${pct}%`, background:week.color }}/></div>
                      <span style={{ ...s.barPct, color:week.color }}>{pct}%</span>
                    </div>
                  </div>
                  <div style={s.daysGrid}>
                    {week.days.map((day, di) => {
                      const done = !!checked[`${wi}-${di}`];
                      return (
                        <div key={di} onClick={() => toggle(wi, di)}
                          style={{ ...s.dayCard, ...(done ? { borderColor:week.color+"55", background:week.color+"0d" } : {}) }}>
                          <div style={{ display:"flex", gap:10, alignItems:"flex-start" }}>
                            <div style={{ ...s.check, ...(done ? { background:week.color, borderColor:week.color } : {}) }}>
                              {done && <span style={{ color:"#fff", fontSize:11 }}>✓</span>}
                            </div>
                            <div>
                              <div style={{ ...s.dayTag, color:week.color }}>{day.day}</div>
                              <div style={{ ...s.dayText, textDecoration:done?"line-through":"none", opacity:done?0.4:1 }}>{day.task}</div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ── RESUME ── */}
        {tab === "resume" && (
          <div>
            <SectionHead title="Resume Bullet Upgrader" sub="Paste a weak bullet. AI rewrites it with numbers, impact, and senior-level language." />
            {!apiSaved && <ApiWarning onGo={() => setTab("settings")} />}
            <div style={s.card}>
              <Label>Your current bullet point</Label>
              <textarea style={s.ta} rows={3}
                placeholder='e.g. "Optimized backend modules and reduced API latency by 30%"'
                value={bullet} onChange={e => setBullet(e.target.value)} />
              <PrimaryBtn onClick={upgradeBullet} disabled={bulletLoading || !bullet.trim() || !apiSaved}>
                {bulletLoading ? "⚡ Upgrading with AI..." : "⚡ Upgrade Bullet"}
              </PrimaryBtn>
              {bulletErr && <p style={{ color:"#f87171", marginTop:10, fontSize:13 }}>{bulletErr}</p>}
            </div>
            {bullets.length > 0 && (
              <div>
                <Label>3 AI-Upgraded Versions</Label>
                {bullets.map((b, i) => (
                  <div key={i} style={s.resultCard}>
                    <div style={s.vBadge}>VERSION {i+1}</div>
                    <p style={s.resultText}>{b}</p>
                    <button onClick={() => navigator.clipboard.writeText(b)} style={s.copyBtn}>Copy</button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── SYSTEM DESIGN ── */}
        {tab === "design" && (
          <div>
            <SectionHead title="System Design Quiz" sub="AI evaluates your answer like a Staff Engineer. No sugarcoating." />
            {!apiSaved && <ApiWarning onGo={() => setTab("settings")} />}
            <div style={s.card}>
              <div style={s.qBadge}>QUESTION {qIdx+1} / {DESIGN_QUESTIONS.length}</div>
              <div style={s.qText}>{DESIGN_QUESTIONS[qIdx]}</div>
              <Label>Your Answer</Label>
              <textarea style={{ ...s.ta, minHeight:160 }} rows={8}
                placeholder="Start with clarifying requirements, then API design, data model, component design, scale considerations..."
                value={answer} onChange={e => setAnswer(e.target.value)} />
              <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
                <PrimaryBtn onClick={evalDesign} disabled={designLoading || !answer.trim() || !apiSaved}>
                  {designLoading ? "🧠 Evaluating..." : "🧠 Evaluate Answer"}
                </PrimaryBtn>
                <SecondaryBtn onClick={() => { setQIdx((qIdx+1)%DESIGN_QUESTIONS.length); setAnswer(""); setFeedback(""); }}>
                  Next Question →
                </SecondaryBtn>
              </div>
            </div>
            {feedback && <FeedbackBox title="AI Interviewer Feedback" text={feedback} />}
          </div>
        )}

        {/* ── COMPANIES ── */}
        {tab === "companies" && (
          <div>
            <SectionHead title="Company Research Dashboard" sub="Click any company for a tailored AI prep guide based on your profile." />
            {!apiSaved && <ApiWarning onGo={() => setTab("settings")} />}
            <div style={s.companyGrid}>
              {COMPANIES.map((c, i) => (
                <button key={i} onClick={() => researchCompany(c)}
                  style={{ ...s.companyCard, ...(company?.name===c.name ? s.companyActive : {}) }}>
                  <div style={s.flag}>{c.flag}</div>
                  <div style={s.cName}>{c.name}</div>
                  <div style={s.cLoc}>{c.location}</div>
                </button>
              ))}
            </div>
            {companyLoading && <Loading text={`Researching ${company?.name}...`} />}
            {companyInfo && !companyLoading && <FeedbackBox title={`${company?.flag} ${company?.name} — Interview Prep Guide`} text={companyInfo} />}
          </div>
        )}

        {/* ── REPORT ── */}
        {tab === "report" && (
          <div>
            <SectionHead title="Weekly Progress Report" sub="AI reads your actual progress and gives an honest review every Sunday." />
            {!apiSaved && <ApiWarning onGo={() => setTab("settings")} />}
            <div style={s.card}>
              <div style={s.statsRow}>
                {[
                  { n: totalDone,              l: "Tasks Done" },
                  { n: totalTasks - totalDone, l: "Remaining" },
                  { n: `${totalPct}%`,         l: "Progress" },
                  { n: WEEK_PLAN.filter((_,i) => weekPct(i)===100).length, l: "Weeks ✓" },
                ].map((st, i) => (
                  <div key={i} style={s.statBox}>
                    <div style={s.statN}>{st.n}</div>
                    <div style={s.statL}>{st.l}</div>
                  </div>
                ))}
              </div>
              <PrimaryBtn onClick={genReport} disabled={reportLoading || !apiSaved}>
                {reportLoading ? "📊 Generating..." : "📊 Generate My Report"}
              </PrimaryBtn>
            </div>
            {report && !reportLoading && <FeedbackBox title="Your Weekly Performance Review" text={report} />}
          </div>
        )}

      </div>
    </div>
  );
}

// ── Sub-components ───────────────────────────────────────────────
function SectionHead({ title, sub }) {
  return (
    <div style={{ marginBottom:24 }}>
      <h2 style={{ margin:0, fontSize:22, fontWeight:800, color:"#f1f5f9" }}>{title}</h2>
      <p style={{ margin:"6px 0 0", fontSize:13, color:"#64748b" }}>{sub}</p>
    </div>
  );
}
function Label({ children }) {
  return <div style={{ fontSize:11, fontWeight:700, color:"#64748b", letterSpacing:1.5, textTransform:"uppercase", marginBottom:8, marginTop:4 }}>{children}</div>;
}
function PrimaryBtn({ children, onClick, disabled }) {
  return <button onClick={onClick} disabled={disabled} style={{ background:disabled?"#1e3a5f":"linear-gradient(135deg,#1d4ed8,#3b82f6)", color:"#fff", border:"none", borderRadius:8, padding:"11px 22px", fontSize:14, fontWeight:700, cursor:disabled?"not-allowed":"pointer", opacity:disabled?0.5:1 }}>{children}</button>;
}
function SecondaryBtn({ children, onClick }) {
  return <button onClick={onClick} style={{ background:"transparent", color:"#60a5fa", border:"1px solid #1e3a5f", borderRadius:8, padding:"11px 22px", fontSize:14, fontWeight:600, cursor:"pointer" }}>{children}</button>;
}
function FeedbackBox({ title, text }) {
  return (
    <div style={{ background:"#0a1628", border:"1px solid #1e3a5f", borderRadius:12, padding:24, marginTop:16 }}>
      <div style={{ fontSize:13, fontWeight:700, color:"#60a5fa", marginBottom:14 }}>{title}</div>
      <pre style={{ fontSize:13, lineHeight:1.75, color:"#94a3b8", whiteSpace:"pre-wrap", wordBreak:"break-word", margin:0, fontFamily:"inherit" }}>{text}</pre>
    </div>
  );
}
function Loading({ text }) {
  return <div style={{ display:"flex", alignItems:"center", gap:10, color:"#64748b", fontSize:14, padding:"16px 0" }}><div style={{ width:8, height:8, borderRadius:"50%", background:"#3b82f6" }}/>{text}</div>;
}
function ApiWarning({ onGo }) {
  return (
    <div style={{ background:"#451a03", border:"1px solid #92400e", borderRadius:10, padding:"14px 18px", marginBottom:16, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
      <span style={{ fontSize:13, color:"#fcd34d" }}>⚠️ Add your Anthropic API key in Settings to use AI features.</span>
      <button onClick={onGo} style={{ background:"#f59e0b", color:"#000", border:"none", borderRadius:6, padding:"6px 14px", fontSize:12, fontWeight:700, cursor:"pointer" }}>Go to Settings →</button>
    </div>
  );
}

// ── Styles ────────────────────────────────────────────────────────
const s = {
  root:        { minHeight:"100vh", background:"#070d1a", color:"#e2e8f0", fontFamily:"'DM Sans','Segoe UI',sans-serif" },
  header:      { background:"linear-gradient(135deg,#0f172a,#0d1f3c)", borderBottom:"1px solid #1e3a5f", padding:"28px 32px", display:"flex", justifyContent:"space-between", alignItems:"center", gap:16, flexWrap:"wrap" },
  badge:       { display:"inline-block", background:"#3b82f611", border:"1px solid #3b82f640", color:"#60a5fa", fontSize:10, fontWeight:700, letterSpacing:3, padding:"4px 10px", borderRadius:4, marginBottom:10, fontFamily:"monospace" },
  h1:          { margin:0, fontSize:26, fontWeight:800, color:"#f1f5f9", letterSpacing:-0.5 },
  hsub:        { margin:"6px 0 0", fontSize:12, color:"#64748b" },
  ringWrap:    { display:"flex", flexDirection:"column", alignItems:"center", gap:4, flexShrink:0 },
  ringLabel:   { fontSize:10, color:"#64748b", letterSpacing:1.5, textTransform:"uppercase" },
  tabBar:      { display:"flex", borderBottom:"1px solid #1e293b", background:"#0a1628", padding:"0 24px", overflowX:"auto", gap:0 },
  tabBtn:      { background:"none", border:"none", borderBottom:"2px solid transparent", color:"#475569", padding:"13px 16px", cursor:"pointer", fontSize:13, fontWeight:600, whiteSpace:"nowrap", display:"flex", alignItems:"center", gap:6 },
  tabActive:   { color:"#60a5fa", borderBottomColor:"#3b82f6" },
  dot:         { width:7, height:7, borderRadius:"50%", background:"#f59e0b", marginLeft:4 },
  body:        { padding:"28px 32px", maxWidth:920, margin:"0 auto" },
  card:        { background:"#0d1f3c", border:"1px solid #1e3a5f", borderRadius:12, padding:24, marginBottom:20 },
  input:       { flex:1, background:"#070d1a", border:"1px solid #1e3a5f", borderRadius:8, color:"#e2e8f0", padding:"11px 14px", fontSize:14, outline:"none", fontFamily:"monospace" },
  ta:          { width:"100%", background:"#070d1a", border:"1px solid #1e3a5f", borderRadius:8, color:"#e2e8f0", padding:"12px 14px", fontSize:14, lineHeight:1.6, resize:"vertical", outline:"none", fontFamily:"inherit", boxSizing:"border-box", marginBottom:14 },
  hint:        { fontSize:13, color:"#64748b", marginTop:0, marginBottom:12 },
  successBadge:{ marginTop:14, fontSize:13, color:"#34d399", background:"#064e3b22", border:"1px solid #064e3b", borderRadius:6, padding:"8px 14px", display:"inline-block" },
  weekCard:    { background:"#0d1f3c", border:"1px solid #1e3a5f", borderRadius:12, padding:20, marginBottom:16 },
  weekTop:     { display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16, flexWrap:"wrap", gap:12 },
  weekNum:     { width:36, height:36, borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:800, color:"#fff", flexShrink:0, fontFamily:"monospace" },
  weekTitle:   { fontSize:14, fontWeight:700, color:"#e2e8f0" },
  weekSub:     { fontSize:11, color:"#64748b", marginTop:2 },
  barOuter:    { width:100, height:5, background:"#1e293b", borderRadius:3, overflow:"hidden" },
  barFill:     { height:"100%", borderRadius:3, transition:"width 0.4s ease" },
  barPct:      { fontSize:12, fontWeight:700, fontFamily:"monospace", minWidth:30 },
  daysGrid:    { display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(210px,1fr))", gap:8 },
  dayCard:     { background:"#0a1628", border:"1px solid #1e293b", borderRadius:8, padding:"10px 12px", cursor:"pointer", transition:"all 0.15s", userSelect:"none" },
  check:       { width:17, height:17, border:"2px solid #334155", borderRadius:4, flexShrink:0, marginTop:2, display:"flex", alignItems:"center", justifyContent:"center", transition:"all 0.2s" },
  dayTag:      { fontSize:10, fontWeight:700, letterSpacing:1.5, textTransform:"uppercase", marginBottom:2, fontFamily:"monospace" },
  dayText:     { fontSize:12, color:"#94a3b8", lineHeight:1.4, transition:"all 0.2s" },
  resultCard:  { background:"#0d1f3c", border:"1px solid #1e3a5f", borderRadius:10, padding:16, marginBottom:12 },
  vBadge:      { fontSize:10, fontWeight:700, color:"#3b82f6", letterSpacing:2, textTransform:"uppercase", marginBottom:8, fontFamily:"monospace" },
  resultText:  { fontSize:14, lineHeight:1.65, color:"#cbd5e1", margin:"0 0 10px" },
  copyBtn:     { background:"#1e3a5f", color:"#60a5fa", border:"none", borderRadius:6, padding:"6px 14px", fontSize:12, fontWeight:600, cursor:"pointer" },
  qBadge:      { fontSize:11, fontWeight:700, color:"#10b981", letterSpacing:2, textTransform:"uppercase", marginBottom:10, fontFamily:"monospace" },
  qText:       { fontSize:20, fontWeight:800, color:"#f1f5f9", marginBottom:20, lineHeight:1.3 },
  companyGrid: { display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(150px,1fr))", gap:12, marginBottom:20 },
  companyCard: { background:"#0d1f3c", border:"1px solid #1e3a5f", borderRadius:10, padding:"18px 12px", cursor:"pointer", textAlign:"center", transition:"all 0.2s", color:"#e2e8f0" },
  companyActive:{ borderColor:"#3b82f6", background:"#1e3a5f33" },
  flag:        { fontSize:28, marginBottom:8 },
  cName:       { fontSize:13, fontWeight:700, color:"#e2e8f0", marginBottom:3 },
  cLoc:        { fontSize:11, color:"#64748b" },
  statsRow:    { display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12, marginBottom:20 },
  statBox:     { textAlign:"center", padding:"16px 8px", background:"#070d1a", borderRadius:8, border:"1px solid #1e293b" },
  statN:       { fontSize:26, fontWeight:800, color:"#3b82f6", fontFamily:"monospace", lineHeight:1, marginBottom:6 },
  statL:       { fontSize:10, color:"#64748b", textTransform:"uppercase", letterSpacing:0.5 },
};
