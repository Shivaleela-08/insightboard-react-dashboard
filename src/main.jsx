import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  BarChart3, Bell, ChevronDown, CircleHelp, Download, FileText,
  LayoutDashboard, Menu, Search, Settings, ShieldCheck, Sparkles,
  Users, X, ArrowUpRight, MoreHorizontal
} from "lucide-react";
import "./styles.css";

const stats = [
  { label: "Documents processed", value: "2,480", change: "+18.4%", icon: FileText },
  { label: "Active users", value: "1,284", change: "+12.7%", icon: Users },
  { label: "Verified answers", value: "96.8%", change: "+3.2%", icon: ShieldCheck },
  { label: "Avg. response", value: "1.8s", change: "-14.1%", icon: Sparkles },
];

const activity = [
  ["Legal Research Team", "Uploaded 42 documents", "2 min ago", "green"],
  ["Priya Sharma", "Completed 18 document queries", "14 min ago", "blue"],
  ["Compliance Team", "Exported verification report", "38 min ago", "purple"],
  ["Arjun Mehta", "Updated workspace settings", "1 hr ago", "orange"],
];

function App() {
  const [open, setOpen] = useState(false);
  const [period, setPeriod] = useState("Last 30 days");

  return (
    <div className="app">
      <aside className={`sidebar ${open ? "open" : ""}`}>
        <div className="brand">
          <div className="brand-mark">I</div>
          <div>
            <strong>InsightBoard</strong>
            <span>Workspace</span>
          </div>
          <button className="close-btn" onClick={() => setOpen(false)}><X size={19}/></button>
        </div>

        <nav>
          <p className="nav-label">Workspace</p>
          <a className="nav-item active"><LayoutDashboard size={18}/> Dashboard</a>
          <a className="nav-item"><FileText size={18}/> Documents <span className="badge">12</span></a>
          <a className="nav-item"><BarChart3 size={18}/> Analytics</a>
          <a className="nav-item"><ShieldCheck size={18}/> Verification</a>

          <p className="nav-label second">Manage</p>
          <a className="nav-item"><Users size={18}/> Team</a>
          <a className="nav-item"><Settings size={18}/> Settings</a>
        </nav>

        <div className="sidebar-card">
          <Sparkles size={19}/>
          <strong>AI insights</strong>
          <p>Get a quick summary of your workspace performance.</p>
          <button>View insights <ArrowUpRight size={15}/></button>
        </div>

        <div className="profile">
          <div className="avatar">SM</div>
          <div className="profile-text">
            <strong>Shivaleela</strong>
            <span>Admin</span>
          </div>
          <MoreHorizontal size={18}/>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <button className="menu-btn" onClick={() => setOpen(true)}><Menu size={21}/></button>
          <div className="search">
            <Search size={18}/>
            <input placeholder="Search documents, users..." />
            <kbd>⌘ K</kbd>
          </div>
          <div className="top-actions">
            <button className="icon-btn"><CircleHelp size={19}/></button>
            <button className="icon-btn notification"><Bell size={19}/><i/></button>
            <div className="mini-avatar">SM</div>
          </div>
        </header>

        <div className="content">
          <section className="hero">
            <div>
              <p className="eyebrow">Tuesday, August 18, 2026</p>
              <h1>Good evening, Shivaleela <span>✦</span></h1>
              <p className="subtitle">Here's what's happening across your workspace today.</p>
            </div>
            <div className="hero-actions">
              <button className="secondary"><Download size={17}/> Export</button>
              <button className="primary"><Sparkles size={17}/> Generate report</button>
            </div>
          </section>

          <section className="stats-grid">
            {stats.map(({label, value, change, icon: Icon}) => (
              <article className="stat-card" key={label}>
                <div className="stat-top"><span>{label}</span><div className="stat-icon"><Icon size={18}/></div></div>
                <div className="stat-value">{value}</div>
                <div className="stat-change"><span>↗ {change}</span> vs previous period</div>
              </article>
            ))}
          </section>

          <section className="grid-two">
            <article className="panel chart-panel">
              <div className="panel-head">
                <div><h2>Workspace activity</h2><p>Queries and documents processed</p></div>
                <button className="select">{period}<ChevronDown size={15}/></button>
              </div>
              <div className="chart">
                <div className="y-labels"><span>800</span><span>600</span><span>400</span><span>200</span><span>0</span></div>
                <div className="chart-area">
                  <div className="grid-lines"><i/><i/><i/><i/><i/></div>
                  <svg viewBox="0 0 700 260" preserveAspectRatio="none" className="line-chart">
                    <defs><linearGradient id="fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#76b900" stopOpacity=".24"/><stop offset="100%" stopColor="#76b900" stopOpacity="0"/></linearGradient></defs>
                    <path d="M0 205 C45 180 55 190 90 155 S140 160 175 135 S220 148 260 105 S315 125 350 95 S400 110 440 74 S495 100 530 55 S590 82 625 45 S665 54 700 24 L700 260 L0 260 Z" fill="url(#fill)"/>
                    <path d="M0 205 C45 180 55 190 90 155 S140 160 175 135 S220 148 260 105 S315 125 350 95 S400 110 440 74 S495 100 530 55 S590 82 625 45 S665 54 700 24" fill="none" stroke="#76b900" strokeWidth="4" strokeLinecap="round"/>
                  </svg>
                  <div className="x-labels"><span>Jul 20</span><span>Jul 27</span><span>Aug 3</span><span>Aug 10</span><span>Aug 17</span></div>
                </div>
              </div>
              <div className="legend"><span><i className="dot green"/> Queries</span><span><i className="dot gray"/> Documents</span></div>
            </article>

            <article className="panel">
              <div className="panel-head">
                <div><h2>Verification score</h2><p>Answer faithfulness</p></div>
                <button className="more"><MoreHorizontal size={19}/></button>
              </div>
              <div className="score-wrap">
                <div className="score-ring"><div><strong>96.8%</strong><span>Verified</span></div></div>
                <div className="score-copy"><strong>Excellent</strong><p>Your answers are consistently grounded in source documents.</p><span className="trend">↑ 3.2% this month</span></div>
              </div>
              <div className="progress-list">
                <div><span>High confidence</span><strong>82%</strong></div><div className="progress"><i style={{width:"82%"}}/></div>
                <div><span>Needs review</span><strong>11%</strong></div><div className="progress"><i style={{width:"11%"}}/></div>
                <div><span>Unverified</span><strong>7%</strong></div><div className="progress"><i style={{width:"7%"}}/></div>
              </div>
            </article>
          </section>

          <section className="grid-two bottom">
            <article className="panel">
              <div className="panel-head"><div><h2>Recent activity</h2><p>Latest workspace events</p></div><button className="text-btn">View all</button></div>
              <div className="activity-list">
                {activity.map(([name, action, time, color]) => (
                  <div className="activity" key={name}>
                    <div className={`activity-icon ${color}`}>{name.split(" ").map(x=>x[0]).join("").slice(0,2)}</div>
                    <div className="activity-copy"><strong>{name}</strong><span>{action}</span></div>
                    <time>{time}</time>
                  </div>
                ))}
              </div>
            </article>

            <article className="panel quick">
              <div className="panel-head"><div><h2>Quick actions</h2><p>Jump into your workflow</p></div></div>
              <button><div className="qa-icon"><FileText size={18}/></div><span><strong>Upload documents</strong><small>Add PDFs to your workspace</small></span><ArrowUpRight size={17}/></button>
              <button><div className="qa-icon"><Search size={18}/></div><span><strong>Search knowledge</strong><small>Ask a question across documents</small></span><ArrowUpRight size={17}/></button>
              <button><div className="qa-icon"><BarChart3 size={18}/></div><span><strong>View analytics</strong><small>Explore performance trends</small></span><ArrowUpRight size={17}/></button>
            </article>
          </section>

          <footer>InsightBoard UI project · Built with React · Responsive by design</footer>
        </div>
      </main>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
