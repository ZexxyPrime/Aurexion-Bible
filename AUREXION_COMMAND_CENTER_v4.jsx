import { useState, useEffect, useContext, createContext, useRef, useCallback, useMemo, memo, useReducer } from "react";
import { AreaChart, Area, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";


// ══════════════════════════════════════════════════════════
// AUREXION COMMAND CENTER v3.0 — COMPLETE AGENCY OS
// Bug-fixed + All New Features
// ══════════════════════════════════════════════════════════

// ── Hooks ──


// ── Style injection ──
(function injectStyles() {
  const s = document.createElement('style');
  s.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Syne:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap');
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
    html,body{background:#070707;color:#EEECEA;font-family:'Syne',sans-serif;height:100%;overflow:hidden}
    #root{height:100vh;display:flex;flex-direction:column}
    ::-webkit-scrollbar{width:4px;height:4px}
    ::-webkit-scrollbar-track{background:#0D0D0D}
    ::-webkit-scrollbar-thumb{background:#202020;border-radius:2px}
    ::-webkit-scrollbar-thumb:hover{background:#8A6E2F}
    input,textarea,select,button{font-family:'Syne',sans-serif;color:#EEECEA}
    input[type=range]{accent-color:#C9A84C}
    input[type=checkbox]{accent-color:#C9A84C;width:14px;height:14px;cursor:pointer}
    .mono{font-family:'JetBrains Mono',monospace!important}
    .head{font-family:'Space Mono',monospace!important}
    .fade-in{animation:fadeIn .2s ease}
    @keyframes fadeIn{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:translateY(0)}}
    @keyframes slideIn{from{transform:translateX(100%)}to{transform:translateX(0)}}
    @keyframes slideDown{from{transform:translateY(-8px);opacity:0}to{transform:translateY(0);opacity:1}}
    @keyframes pulse{0%,100%{opacity:1}50%{opacity:.5}}
    .slide-in{animation:slideIn .2s ease}
    .slide-down{animation:slideDown .15s ease}
    .row-hover:hover{background:rgba(201,168,76,.04)!important}
    .nav-item{display:flex;align-items:center;gap:10px;padding:9px 14px;cursor:pointer;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#808078;transition:all .15s;border-left:2px solid transparent;user-select:none}
    .nav-item:hover{color:#D4D4CC;background:rgba(255,255,255,.03)}
    .nav-item.active{color:#C9A84C;background:rgba(201,168,76,.08);border-left-color:#C9A84C}
    .btn{background:none;border:1px solid #202020;padding:6px 14px;font-size:11px;letter-spacing:.1em;text-transform:uppercase;cursor:pointer;color:#EEECEA;border-radius:2px;transition:all .15s;font-family:'Syne',sans-serif;display:inline-flex;align-items:center;gap:6px;white-space:nowrap}
    .btn:hover{border-color:#C9A84C;color:#C9A84C}
    .btn:active{opacity:.85}
    .btn-gold{background:#C9A84C!important;color:#070707!important;border-color:#C9A84C!important;font-weight:700}
    .btn-gold:hover{background:#F0CC6E!important;border-color:#F0CC6E!important;color:#070707!important}
    .btn-danger{border-color:#BF4F4F;color:#BF4F4F}
    .btn-danger:hover{background:rgba(191,79,79,.1)}
    .btn-sm{padding:4px 10px;font-size:10px}
    .card{background:#0D0D0D;border:1px solid #202020;border-radius:2px}
    .card-gold{border-top:2px solid #C9A84C}
    .section-label{font-family:'JetBrains Mono',monospace;font-size:9px;letter-spacing:.18em;text-transform:uppercase;color:#C9A84C}
    .big-num{font-family:'Space Mono',monospace;font-size:26px;font-weight:700;color:#EEECEA;line-height:1.1}
    .input{background:#0D0D0D;border:1px solid #202020;border-radius:2px;padding:7px 10px;font-size:12px;color:#EEECEA;outline:none;transition:border-color .15s;width:100%}
    .input:focus{border-color:#C9A84C}
    .select{background:#0D0D0D;border:1px solid #202020;border-radius:2px;padding:7px 10px;font-size:12px;color:#EEECEA;outline:none;cursor:pointer;appearance:none;width:100%}
    .select:focus{border-color:#C9A84C}
    .textarea{background:#0D0D0D;border:1px solid #202020;border-radius:2px;padding:8px 10px;font-size:12px;color:#EEECEA;outline:none;resize:vertical;width:100%;font-family:'Syne',sans-serif}
    .textarea:focus{border-color:#C9A84C}
    .badge{display:inline-flex;align-items:center;padding:2px 7px;border-radius:2px;font-size:10px;letter-spacing:.08em;font-family:'JetBrains Mono',monospace;font-weight:500;text-transform:uppercase}
    .overlay{position:fixed;inset:0;background:rgba(0,0,0,.85);z-index:1000;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(2px)}
    .modal{background:#0D0D0D;border:1px solid #202020;border-radius:2px;max-height:90vh;overflow-y:auto}
    .drawer{position:fixed;right:0;top:0;bottom:0;background:#0D0D0D;border-left:1px solid #202020;z-index:900;width:500px;overflow-y:auto}
    .toast-container{position:fixed;top:16px;right:16px;z-index:2000;display:flex;flex-direction:column;gap:8px;pointer-events:none}
    .toast{padding:10px 16px;border-radius:2px;font-size:12px;min-width:280px;max-width:360px;display:flex;align-items:center;gap:8px;border-left:3px solid;animation:slideDown .15s ease;pointer-events:auto}
    .toast-success{background:#0D1a10;border-color:#4A8C5C}
    .toast-error{background:#1a0d0d;border-color:#BF4F4F}
    .toast-info{background:#0d1220;border-color:#4A7ABF}
    .toast-warn{background:#1a1200;border-color:#C07830}
    .tab{padding:8px 16px;font-size:11px;letter-spacing:.1em;text-transform:uppercase;cursor:pointer;color:#808078;border-bottom:2px solid transparent;transition:all .15s;background:none;border-top:none;border-left:none;border-right:none;font-family:'Syne',sans-serif}
    .tab:hover{color:#D4D4CC}
    .tab.active{color:#C9A84C;border-bottom-color:#C9A84C}
    .kanban-col{min-width:210px;max-width:210px;background:#0D0D0D;border:1px solid #202020;border-radius:2px;display:flex;flex-direction:column;border-top:2px solid #C9A84C}
    .deal-card{background:#131313;border:1px solid #202020;border-radius:2px;padding:12px;cursor:pointer;transition:border-color .15s;margin:0 8px 8px}
    .deal-card:hover{border-color:#C9A84C}
    .kanban-col.drag-over{background:rgba(201,168,76,.04);border-color:#C9A84C}
    .progress-bar{height:4px;background:#1A1A1A;border-radius:2px;overflow:hidden}
    .progress-fill{height:100%;border-radius:2px;transition:width .3s ease}
    .tr{border-bottom:1px solid #131313}
    .tr:hover{background:rgba(201,168,76,.03)}
    .th{padding:8px 12px;font-family:'JetBrains Mono',monospace;font-size:9px;letter-spacing:.12em;text-transform:uppercase;color:#808078;cursor:pointer;user-select:none;white-space:nowrap;text-align:left}
    .th:hover{color:#C9A84C}
    .td{padding:9px 12px;font-size:12px;color:#D4D4CC;overflow:hidden}
    .dot{width:7px;height:7px;border-radius:50%;display:inline-block;flex-shrink:0}
    .client-card{background:#0D0D0D;border:1px solid #202020;border-radius:2px;padding:16px;cursor:pointer;transition:border-color .15s}
    .client-card:hover{border-color:#C9A84C}
    .search-overlay{position:fixed;inset:0;background:rgba(0,0,0,.92);z-index:1500;display:flex;align-items:flex-start;justify-content:center;padding-top:80px}
    .search-box{background:#0D0D0D;border:1px solid #C9A84C;border-radius:2px;width:620px;max-height:520px;overflow:hidden;display:flex;flex-direction:column}
    .notif-panel{position:fixed;top:44px;right:0;width:360px;background:#0D0D0D;border:1px solid #202020;z-index:900;max-height:500px;overflow-y:auto;border-top:2px solid #C9A84C}
    .divider{height:1px;background:#202020;margin:14px 0}
    .label{font-size:11px;color:#808078;font-family:'JetBrains Mono',monospace;letter-spacing:.08em;text-transform:uppercase;margin-bottom:5px;display:block}
    .truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:160px;display:block}
    .empty-state{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:60px 20px;color:#808078;text-align:center;gap:12px}
    .roi-box{background:#131313;border:1px solid #202020;border-radius:2px;padding:20px;font-family:'JetBrains Mono',monospace}
    .confirm-overlay{position:fixed;inset:0;background:rgba(0,0,0,.88);z-index:2000;display:flex;align-items:center;justify-content:center}
    .aria-msg-user{background:rgba(201,168,76,.12);border:1px solid rgba(201,168,76,.25);border-radius:2px;padding:10px 14px;margin-left:40px}
    .aria-msg-ai{background:#131313;border:1px solid #202020;border-radius:2px;padding:10px 14px;margin-right:40px}
    .aria-thinking{animation:pulse 1.5s infinite}
    .shortcut-key{background:#1A1A1A;border:1px solid #202020;border-radius:2px;padding:2px 6px;font-family:'JetBrains Mono',monospace;font-size:10px;color:#C9A84C}
    .cal-day{background:#0D0D0D;min-height:80px;padding:6px;cursor:pointer;transition:background .1s;border:1px solid transparent}
    .cal-day:hover{background:#131313}
    .cal-day.today{border-color:#C9A84C}
    .cal-day.other-month{opacity:.3}
    .scorecard-ring{position:relative;display:inline-flex;align-items:center;justify-content:center}
    .churn-high{color:#BF4F4F;background:rgba(191,79,79,.15);border:1px solid rgba(191,79,79,.3)}
    .churn-med{color:#C07830;background:rgba(192,120,48,.15);border:1px solid rgba(192,120,48,.3)}
    .churn-low{color:#4A8C5C;background:rgba(74,140,92,.15);border:1px solid rgba(74,140,92,.3)}
  `;
  document.head.appendChild(s);
})();

// ── Color tokens ──
const C = {
  bg:'#070707',s1:'#0D0D0D',s2:'#131313',s3:'#1A1A1A',
  border:'#202020',gold:'#C9A84C',goldBright:'#F0CC6E',goldDim:'#8A6E2F',
  text:'#EEECEA',text2:'#D4D4CC',muted:'#808078',
  green:'#4A8C5C',red:'#BF4F4F',blue:'#4A7ABF',amber:'#C07830',purple:'#8060C0'
};

// ── SVG Icons ──
const ICONS = {
  home:'M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M9 22V12h6v10',
  users:'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2 M23 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75',
  dollar:'M12 1v22 M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6',
  target:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12z M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  search:'M21 21l-6-6m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0',
  bell:'M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9 M13.73 21a2 2 0 0 1-3.46 0',
  plus:'M12 5v14 M5 12h14',x:'M18 6 6 18 M6 6l12 12',
  check:'M20 6 9 17 4 12',
  edit:'M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7 M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z',
  trash:'M3 6h18 M8 6V4h8v2 M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6',
  upload:'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4 M17 8l-5-5-5 5 M12 3v12',
  download:'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4 M7 10l5 5 5-5 M12 15V3',
  settings:'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z',
  mail:'M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z M22 6l-10 7L2 6',
  phone:'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z',
  globe:'M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2z M2 12h20 M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z',
  calendar:'M19 4H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z M16 2v4 M8 2v4 M3 10h18',
  zap:'M13 2L3 14h9l-1 8 10-12h-9l1-8z',
  alert:'M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z M12 9v4 M12 17h.01',
  checkCircle:'M22 11.08V12a10 10 0 1 1-5.93-9.14 M22 4 12 14.01l-3-3',
  xCircle:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M15 9l-6 6 M9 9l6 6',
  barChart:'M12 20V10 M18 20V4 M6 20v-4',
  filter:'M22 3H2l8 9.46V19l4 2v-8.54L22 3z',
  star:'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z',
  briefcase:'M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2',
  clock:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M12 6v6l4 2',
  activity:'M22 12h-4l-3 9L9 3l-3 9H2',
  user:'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  tag:'M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z M7 7h.01',
  refresh:'M23 4v6h-6 M1 20v-6h6 M3.51 9a9 9 0 0 1 14.85-3.36L23 10 M1 14l4.64 4.36A9 9 0 0 0 20.49 15',
  shield:'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
  layers:'M12 2 2 7l10 5 10-5-10-5z M2 17l10 5 10-5 M2 12l10 5 10-5',
  newspaper:'M4 22h14a2 2 0 0 0 2-2V7.5L14.5 2H6a2 2 0 0 0-2 2v4 M14 2v6h6 M4 12H2v-2 M4 18H2v-2 M4 15H2',
  cpu:'M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18',
  messageSquare:'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',
  fileText:'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8',
  send:'M22 2L11 13 M22 2l-7 20-4-9-9-4 20-7z',
  trendUp:'M23 6l-9.5 9.5-5-5L1 18 M17 6h6v6',
  arrowUp:'M12 19V5 M5 12l7-7 7 7',
  arrowDown:'M12 5v14 M19 12l-7 7-7-7',
  chevRight:'M9 18l6-6-6-6',chevLeft:'M15 18l-6-6 6-6',chevDown:'M6 9l6 6 6-6',
  percent:'M19 5 5 19 M6.5 6.5h.01 M17.5 17.5h.01',
  repeat:'M17 1l4 4-4 4 M3 11V9a4 4 0 0 1 4-4h14 M7 23l-4-4 4-4 M21 13v2a4 4 0 0 1-4 4H3',
  clipboard:'M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2 M9 2h6v4H9z',
  award:'M12 15a7 7 0 1 0 0-14 7 7 0 0 0 0 14z M8.21 13.89L7 23l5-3 5 3-1.21-9.12',
  slash:'M22 2 2 22',database:'M12 2a9 3 0 1 0 0 6A9 3 0 0 0 12 2z M3 5v4a9 3 0 0 0 18 0V5 M3 13v4a9 3 0 0 0 18 0v-4',
  package:'M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z M3.27 6.96 12 12.01l8.73-5.05 M12 22.08V12',
  eye:'M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
};
const Ic = ({ n, s=16, c='currentColor', style:st }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8"
       strokeLinecap="round" strokeLinejoin="round" style={st}
       dangerouslySetInnerHTML={{__html: ICONS[n]||ICONS.slash}}/>
);

// ── Utils ──
const uid = () => Math.random().toString(36).slice(2,10);
const fmt$ = n => '$'+Number(n||0).toLocaleString('en-US',{minimumFractionDigits:0,maximumFractionDigits:0});
const fmtK = n => n>=1000?`$${(n/1000).toFixed(1)}k`:fmt$(n);
const fmtDate = d => d?new Date(d).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}):'—';
const fmtShort = d => d?new Date(d).toLocaleDateString('en-US',{month:'short',day:'numeric'}):'—';
const today = () => new Date().toISOString().slice(0,10);
const daysSince = d => d?Math.floor((Date.now()-new Date(d))/86400000):0;
const scoreColor = s => s>=8?C.green:s>=5?C.amber:C.red;
const scoreLabel = s => s>=8?'HIGH':s>=5?'MED':'LOW';

const NICHES=['Dental','MedSpa','HVAC','Insurance','Real Estate','Roofing','Law Firm','Chiropractic','Plumbing','Other'];
const LEAD_STATUS=['Cold','Contacted','Replied','Interested','Lost','Converted'];
const LEAD_SOURCES=['Google Maps','Apollo','LinkedIn','Manual','Referral','Apify','Clay'];
const PIPELINE_STAGES=['Lead','Contacted','Replied','Call Booked','Proposal','Negotiating','Won','Lost'];
const SERVICE_TYPES=['Missed Call AI','Review Generation','Chatbot','Voice Agent','Lead Follow-up','CRM Setup','Reporting','GoHighLevel','Custom'];
const NICHE_COLORS={Dental:C.blue,MedSpa:C.purple,HVAC:C.amber,Insurance:C.green,'Real Estate':C.gold,Roofing:C.amber,'Law Firm':C.blue,Chiropractic:C.purple,Plumbing:C.blue,Other:C.muted,INTERNAL:C.muted};
const STATUS_COLORS={Cold:C.muted,Contacted:C.blue,Replied:C.amber,Interested:C.gold,Lost:C.red,Converted:C.green,Active:C.green,'At Risk':C.amber,Paused:C.muted,Churned:C.red,Won:C.green,Lead:C.blue,RUNNING:C.green,PAUSED:C.amber,ERROR:C.red,DISABLED:C.muted,PAID:C.green,PENDING:C.amber,OVERDUE:C.red,REFUNDED:C.muted,Published:C.green,Scheduled:C.blue,Draft:C.muted,Review:C.amber,Archived:C.muted,ACTIVE:C.green,ENDED:C.muted,OPERATIONAL:C.green,DEGRADED:C.amber,DOWN:C.red,'In Progress':C.blue,Done:C.green,Backlog:C.muted,'To Do':C.muted};

const exportCSV = (data, filename, cols) => {
  if (!data||!data.length) return;
  const h = cols.map(c=>c.label).join(',');
  const rows = data.map(r=>cols.map(c=>`"${String(c.get?c.get(r):(r[c.key]||'')).replace(/"/g,'""')}"`).join(','));
  const blob = new Blob([h+'\n'+rows.join('\n')],{type:'text/csv'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=filename;a.click();
};

// ── localStorage ──
const LS = {
  leads:'ax_leads',clients:'ax_clients',pipeline:'ax_pipeline',
  transactions:'ax_transactions',expenses:'ax_expenses',
  emailCampaigns:'ax_email_campaigns',adCampaigns:'ax_ad_campaigns',
  automations:'ax_automations',content:'ax_content',
  team:'ax_team',tasks:'ax_tasks',competitors:'ax_competitors',
  proposals:'ax_proposals',onboardings:'ax_onboardings',
  recurringInvoices:'ax_recurring',revenueTarget:'ax_rev_target',
  settings:'ax_settings',initialized:'ax_initialized',
};
const lsGet = (k,fb) => fb;
const lsSet = (k,v) => {};

// ── Sample data — called SYNCHRONOUSLY before first render ──
const SAMPLE = () => {
  const ago = d => new Date(Date.now()-d*864e5).toISOString().slice(0,10);
  return {
    leads:[
      {id:'l1',name:'Dr. Sarah Chen',businessName:'Bright Smiles Dental',email:'sarah@brightsmiles.com',phone:'(212) 555-0142',city:'New York',state:'NY',niche:'Dental',rating:4.2,reviews:87,website:'brightsmiles.com',source:'Google Maps',score:9,status:'Interested',dateAdded:ago(5),lastContacted:ago(2),notes:'Very interested in missed call AI.',tags:'hot,high-value'},
      {id:'l2',name:'Mike Torres',businessName:'Torres HVAC Solutions',email:'mike@torreshvac.com',phone:'(312) 555-0891',city:'Chicago',state:'IL',niche:'HVAC',rating:3.8,reviews:34,website:'torreshvac.com',source:'Apollo',score:7,status:'Contacted',dateAdded:ago(12),lastContacted:ago(7),notes:'Responded, asked for pricing.',tags:'warm'},
      {id:'l3',name:'Lisa Park',businessName:'Park MedSpa',email:'lisa@parkmedspa.com',phone:'(310) 555-0334',city:'Los Angeles',state:'CA',niche:'MedSpa',rating:4.6,reviews:212,website:'parkmedspa.com',source:'LinkedIn',score:8,status:'Replied',dateAdded:ago(3),lastContacted:ago(1),notes:'Loves AI booking assistant idea.',tags:'hot'},
      {id:'l4',name:'Carlos Mendez',businessName:'Mendez Family Dentistry',email:'carlos@mendezdds.com',phone:'(305) 555-0145',city:'Miami',state:'FL',niche:'Dental',rating:4.8,reviews:143,website:'mendezdds.com',source:'Google Maps',score:9,status:'Contacted',dateAdded:ago(6),lastContacted:ago(1),notes:'Discovery call Friday.',tags:'hot,high-value'},
      {id:'l5',name:'Amanda Ross',businessName:'Ross Realty Partners',email:'amanda@rossrealty.com',phone:'(602) 555-0723',city:'Phoenix',state:'AZ',niche:'Real Estate',rating:4.0,reviews:56,website:'rossrealty.com',source:'Referral',score:6,status:'Cold',dateAdded:ago(8),lastContacted:null,notes:'',tags:'referral'},
      {id:'l6',name:'James Wilson',businessName:'Wilson Insurance',email:'jwilson@wilsonins.com',phone:'(404) 555-0567',city:'Atlanta',state:'GA',niche:'Insurance',rating:3.5,reviews:18,website:'wilsonins.com',source:'Manual',score:4,status:'Cold',dateAdded:ago(20),lastContacted:null,notes:'',tags:''},
    ],
    clients:[
      {id:'c1',name:'Bright Smiles Dental',contact:'Dr. Sarah Chen',email:'sarah@brightsmiles.com',phone:'(212)555-0142',niche:'Dental',mrr:2400,status:'Active',startDate:'2024-01-15',services:['Missed Call AI','Review Generation','GoHighLevel'],healthScore:8.5,website:'brightsmiles.com',notes:'Great client, very responsive.',missedCallsRecovered:47,appointmentsBooked:31,reviewsGenerated:23,leadFollowups:156,hoursSaved:40},
      {id:'c2',name:'Torres HVAC Solutions',contact:'Mike Torres',email:'mike@torreshvac.com',phone:'(312)555-0891',niche:'HVAC',mrr:1800,status:'Active',startDate:'2024-03-01',services:['Missed Call AI','Lead Follow-up'],healthScore:6.2,website:'torreshvac.com',notes:'Invoice slightly overdue.',missedCallsRecovered:28,appointmentsBooked:19,reviewsGenerated:8,leadFollowups:94,hoursSaved:22},
    ],
    pipeline:[
      {id:'p1',businessName:'Park MedSpa',contactName:'Lisa Park',value:3200,stage:'Proposal',probability:70,niche:'MedSpa',daysInStage:3,lastActivity:ago(1),expectedClose:ago(-14),notes:'Proposal sent.',owner:'ZEX'},
      {id:'p2',businessName:'Mendez Dentistry',contactName:'Carlos Mendez',value:2800,stage:'Call Booked',probability:50,niche:'Dental',daysInStage:1,lastActivity:ago(1),expectedClose:ago(-21),notes:'Call Friday.',owner:'ZEX'},
      {id:'p3',businessName:'Nexus Law Group',contactName:'Thomas Hayes',value:4500,stage:'Negotiating',probability:80,niche:'Law Firm',daysInStage:6,lastActivity:ago(2),expectedClose:ago(-7),notes:'Very close.',owner:'ZEX'},
    ],
    transactions:[
      {id:'t1',clientId:'c1',clientName:'Bright Smiles Dental',type:'Monthly Retainer',amount:2400,date:ago(5),status:'PAID',invoiceNum:'INV-001',paymentMethod:'Payoneer',notes:''},
      {id:'t2',clientId:'c2',clientName:'Torres HVAC Solutions',type:'Monthly Retainer',amount:1800,date:ago(10),status:'OVERDUE',invoiceNum:'INV-002',paymentMethod:'Payoneer',notes:'10 days overdue.'},
      {id:'t3',clientId:'c1',clientName:'Bright Smiles Dental',type:'Setup Fee',amount:1200,date:ago(60),status:'PAID',invoiceNum:'INV-000',paymentMethod:'Payoneer',notes:''},
    ],
    expenses:[
      {id:'e1',category:'Tools & Software',vendor:'GoHighLevel',amount:297,date:ago(15),billingCycle:'monthly',notes:'GHL SaaS'},
      {id:'e2',category:'Tools & Software',vendor:'Instantly.ai',amount:97,date:ago(15),billingCycle:'monthly',notes:'Email outreach'},
      {id:'e3',category:'Tools & Software',vendor:'Vapi.ai',amount:50,date:ago(15),billingCycle:'monthly',notes:'Voice AI'},
      {id:'e4',category:'Tools & Software',vendor:'Make.com',amount:29,date:ago(15),billingCycle:'monthly',notes:'Automations'},
      {id:'e5',category:'Advertising',vendor:'Meta Ads',amount:650,date:ago(10),billingCycle:'one-time',notes:'Oct campaign'},
    ],
    emailCampaigns:[
      {id:'ec1',name:'Dental NYC Q4',niche:'Dental',platform:'Instantly',status:'Active',sendsPerDay:80,totalSent:1640,openRate:38,replyRate:5.2,positiveReplyRate:2.1,callsBooked:14,startDate:ago(25),weeks:[
        {week:'Week 1',sends:400,opens:156,openPct:39,replies:22,replyPct:5.5,positive:9,positivePct:2.3,callsBooked:4,notes:'Strong start'},
        {week:'Week 2',sends:480,opens:182,openPct:37.9,replies:25,replyPct:5.2,positive:10,positivePct:2.1,callsBooked:5,notes:'Consistent'},
        {week:'Week 3',sends:520,opens:194,openPct:37.3,replies:26,replyPct:5.0,positive:11,positivePct:2.1,callsBooked:5,notes:'Added 2 inboxes'},
        {week:'Week 4',sends:240,opens:92,openPct:38.3,replies:14,replyPct:5.8,positive:6,positivePct:2.5,callsBooked:3,notes:'Mid-week data'},
      ]},
    ],
    adCampaigns:[
      {id:'ac1',name:'MedSpa Lead Gen — NYC',platform:'Meta',objective:'Lead Gen',niche:'MedSpa',startDate:ago(45),dailyBudget:100,totalBudget:5000,status:'ACTIVE',totalSpend:3250,impressions:187400,clicks:5230,leads:89,callsBooked:23,deals:4,revenue:14800,weeks:[
        {week:'Week 1',spend:700,impressions:40000,clicks:1100,ctrPct:2.75,leads:18,cpl:38.9,callsBooked:5,dealsWon:1,revenue:2800,notes:''},
        {week:'Week 2',spend:700,impressions:42000,clicks:1150,ctrPct:2.74,leads:21,cpl:33.3,callsBooked:6,dealsWon:1,revenue:3200,notes:''},
        {week:'Week 3',spend:700,impressions:45000,clicks:1280,ctrPct:2.84,leads:24,cpl:29.2,callsBooked:7,dealsWon:1,revenue:3600,notes:'Best week'},
        {week:'Week 4',spend:700,impressions:38000,clicks:980,ctrPct:2.58,leads:19,cpl:36.8,callsBooked:4,dealsWon:1,revenue:3200,notes:''},
        {week:'Week 5',spend:450,impressions:22400,clicks:720,ctrPct:3.21,leads:7,cpl:64.3,callsBooked:1,dealsWon:0,revenue:0,notes:'Partial'},
      ]},
    ],
    automations:[
      {id:'a1',name:'Missed Call Responder — Bright Smiles',clientName:'Bright Smiles Dental',type:'Missed Call',status:'RUNNING',lastRun:new Date().toISOString(),lastResult:'SUCCESS',avgRunsPerDay:12,errorRate:0},
      {id:'a2',name:'Review Request Sequence — Bright Smiles',clientName:'Bright Smiles Dental',type:'Review Gen',status:'RUNNING',lastRun:new Date().toISOString(),lastResult:'SUCCESS',avgRunsPerDay:3,errorRate:0},
      {id:'a3',name:'Lead Follow-up Drip — Torres HVAC',clientName:'Torres HVAC Solutions',type:'Lead Follow-up',status:'RUNNING',lastRun:new Date().toISOString(),lastResult:'SUCCESS',avgRunsPerDay:7,errorRate:2.1},
      {id:'a4',name:'Google Maps Lead Scraper',clientName:'INTERNAL',type:'Custom',status:'RUNNING',lastRun:new Date().toISOString(),lastResult:'SUCCESS',avgRunsPerDay:1,errorRate:0},
    ],
    content:[
      {id:'co1',title:'5 Signs Your Dental Practice Is Losing Patients to Missed Calls',type:'LinkedIn Post',platform:'LinkedIn',status:'Published',scheduledDate:ago(10),hook:'Most dental offices lose 30% of new patients before answering.',body:'Full post...',keyword:'dental AI',views:2400,reactions:89,comments:23,dmFromPost:7},
      {id:'co2',title:'How We Booked 31 Extra Appointments in 30 Days',type:'LinkedIn Post',platform:'LinkedIn',status:'Published',scheduledDate:ago(5),hook:'No extra staff. No ad spend. Just AI.',body:'Case study...',keyword:'missed call AI',views:4100,reactions:156,comments:41,dmFromPost:12},
      {id:'co3',title:'MedSpa AI Automation Case Study',type:'YouTube Video',platform:'YouTube',status:'Scheduled',scheduledDate:ago(-5),hook:'Full breakdown of $3200 MedSpa client.',body:'Script...',keyword:'medspa automation',views:0,reactions:0,comments:0,dmFromPost:0},
    ],
    team:[
      {id:'tm1',name:'ZEX (Founder)',role:'CEO / Operations',email:'zex@aurexion.com',phone:'',country:'India',contractType:'Owner',rate:0,skills:['Strategy','Sales','Delivery','AI'],startDate:'2024-01-01',status:'Active'},
    ],
    tasks:[
      {id:'tk1',title:'Send proposal to Lisa Park',type:'Sales',assigneeId:'tm1',priority:'HIGH',dueDate:ago(-1),status:'IN PROGRESS',estimatedHours:1},
      {id:'tk2',title:'Weekly report — Torres HVAC',type:'Delivery',assigneeId:'tm1',priority:'MEDIUM',dueDate:ago(-3),status:'TO DO',estimatedHours:1},
      {id:'tk3',title:'LinkedIn post — dental case study',type:'Marketing',assigneeId:'tm1',priority:'LOW',dueDate:ago(-7),status:'BACKLOG',estimatedHours:2},
    ],
    competitors:[
      {id:'comp1',name:'SMMA Agency X',website:'smmaagenyx.com',niches:['Dental','HVAC'],pricing:'$1500-3000/mo',strengths:'Strong brand, YouTube',weaknesses:'No AI delivery',threatLevel:'Medium',lastResearched:ago(20),notes:'Targeting same dental niche.'},
    ],
    proposals:[
      {id:'pr1',clientName:'Park MedSpa',niche:'MedSpa',status:'Sent',createdDate:ago(3),value:3200,services:['Missed Call AI','Review Generation'],setupFee:997,mrr:3200,roiProjected:'$8,400/mo in recovered revenue',notes:'Custom medspa proposal',sentDate:ago(3)},
    ],
    onboardings:[],
    recurringInvoices:[
      {id:'ri1',clientId:'c1',clientName:'Bright Smiles Dental',amount:2400,dayOfMonth:1,status:'Active',lastGenerated:ago(5),nextDue:ago(-26),notes:''},
      {id:'ri2',clientId:'c2',clientName:'Torres HVAC Solutions',amount:1800,dayOfMonth:1,status:'Active',lastGenerated:ago(10),nextDue:ago(-21),notes:''},
    ],
    revenueTarget:{target:10000,deadline:'2025-06-01',label:'$10k MRR'},
    settings:{agencyName:'Aurexion',founded:'2024',teamSize:'1',website:'aurexion.com',email:'zex@aurexion.com',phone:'',address:'Lalitpur, India',currency:'USD',fiscalYearStart:'January',paymentTerms:'Net 15',lateFeePct:5,taxId:'',notifInvoiceOverdueDays:7,notifHealthBelow:5,notifReplyRateBelow:3,notifLeadScoreAbove:8,accentColor:'#C9A84C'},
  };
};

// ── initData — SYNCHRONOUS, called before render ──
function initData() {
  if (lsGet(LS.initialized, false)) return;
  const s = SAMPLE();
  Object.keys(LS).forEach(k => {
    if (k !== 'initialized' && s[k] !== undefined) lsSet(LS[k], s[k]);
  });
  lsSet(LS.initialized, true);
}

// ── MRR sparkline data ──
const MRR_DATA = [
  {month:'May',mrr:800,exp:280},{month:'Jun',mrr:1200,exp:380},{month:'Jul',mrr:1800,exp:450},
  {month:'Aug',mrr:2400,exp:520},{month:'Sep',mrr:3600,exp:680},{month:'Oct',mrr:4200,exp:750},
];
// ══════════════════════════════════════════════════════════
// B: APP CONTEXT + REUSABLE COMPONENTS
// ══════════════════════════════════════════════════════════

const AppCtx = createContext(null);

function AppProvider({children}) {
  // ── Initialize state from SAMPLE data (no localStorage needed) ──
  const _S = SAMPLE();
  const [leads,setLeads] = useState(_S.leads);
  const [clients,setClients] = useState(_S.clients);
  const [pipeline,setPipeline] = useState(_S.pipeline);
  const [transactions,setTransactions] = useState(_S.transactions);
  const [expenses,setExpenses] = useState(_S.expenses);
  const [emailCampaigns,setEmailCampaigns] = useState(_S.emailCampaigns);
  const [adCampaigns,setAdCampaigns] = useState(_S.adCampaigns);
  const [automations,setAutomations] = useState(_S.automations);
  const [content,setContent] = useState(_S.content);
  const [team,setTeam] = useState(_S.team);
  const [tasks,setTasks] = useState(_S.tasks);
  const [competitors,setCompetitors] = useState(_S.competitors);
  const [proposals,setProposals] = useState(_S.proposals);
  const [onboardings,setOnboardings] = useState(_S.onboardings);
  const [recurringInvoices,setRecurringInvoices] = useState(_S.recurringInvoices);
  const [revenueTarget,setRevenueTarget] = useState(_S.revenueTarget);
  const [settings,setSettings] = useState(_S.settings);
  const [toasts,setToasts] = useState([]);
  const [activeSection,setActiveSection] = useState('overview');
  const [globalSearchOpen,setGlobalSearchOpen] = useState(false);
  const [quickAddOpen,setQuickAddOpen] = useState(false);
  const [notifOpen,setNotifOpen] = useState(false);
  const [shortcutsOpen,setShortcutsOpen] = useState(false);

  const toast = useCallback((msg,type='info') => {
    const id=uid();
    setToasts(p=>[...p,{id,msg,type}]);
    setTimeout(()=>setToasts(p=>p.filter(t=>t.id!==id)),3500);
  },[]);

  // ── Simple in-memory CRUD factories ──
  const mk_add = (setter,label) => (item) => {
    setter(p=>[...p,{...item,id:uid()}]);
    if(label) toast(label+' added','success');
  };
  const mk_upd = (setter) => (id,up) => setter(p=>p.map(x=>x.id===id?{...x,...up}:x));
  const mk_del = (setter,label) => (id) => {
    setter(p=>p.filter(x=>x.id!==id));
    if(label) toast(label+' deleted','info');
  };

  const addLead    = mk_add(setLeads,'Lead');
  const updateLead = mk_upd(setLeads);
  const deleteLead = mk_del(setLeads,'Lead');
  const bulkAddLeads = (arr) => setLeads(p=>[...p,...arr.map(l=>({...l,id:uid()}))]);

  const addClient    = mk_add(setClients,'Client');
  const updateClient = mk_upd(setClients);
  const deleteClient = mk_del(setClients,'Client');

  const addDeal    = mk_add(setPipeline,'Deal');
  const updateDeal = mk_upd(setPipeline);
  const deleteDeal = mk_del(setPipeline,'Deal');

  const addTransaction    = mk_add(setTransactions,'Transaction');
  const updateTransaction = mk_upd(setTransactions);
  const deleteTransaction = mk_del(setTransactions,'Transaction');

  const addExpense  = mk_add(setExpenses,'Expense');
  const deleteExpense = mk_del(setExpenses,'Expense');

  const addEmailCampaign = (c) => { setEmailCampaigns(p=>[...p,{...c,id:uid(),weeks:[]}]); toast('Campaign added','success'); };
  const updateEmailCampaign = mk_upd(setEmailCampaigns);

  const addAdCampaign = (c) => { setAdCampaigns(p=>[...p,{...c,id:uid(),weeks:[]}]); toast('Ad campaign added','success'); };
  const updateAdCampaign = mk_upd(setAdCampaigns);

  const addAutomation    = mk_add(setAutomations,'Automation');
  const updateAutomation = mk_upd(setAutomations);
  const deleteAutomation = mk_del(setAutomations,'Automation');

  const addContent    = mk_add(setContent,'Content');
  const updateContent = mk_upd(setContent);
  const deleteContent = mk_del(setContent,'Content');

  const addTeamMember    = mk_add(setTeam,'Member');
  const updateTeamMember = mk_upd(setTeam);
  const deleteTeamMember = mk_del(setTeam,'Member');

  const addTask    = mk_add(setTasks,'Task');
  const updateTask = mk_upd(setTasks);
  const deleteTask = mk_del(setTasks,'Task');

  const addCompetitor    = mk_add(setCompetitors,'Competitor');
  const updateCompetitor = mk_upd(setCompetitors);
  const deleteCompetitor = mk_del(setCompetitors,'Competitor');

  const deleteEmailCampaign = mk_del(setEmailCampaigns,'Campaign');
  const deleteAdCampaign    = mk_del(setAdCampaigns,'Ad Campaign');
  const updateExpense       = mk_upd(setExpenses);
  const deleteOnboarding    = mk_del(setOnboardings,'Onboarding');
  const addProposal    = mk_add(setProposals,'Proposal');
  const updateProposal = mk_upd(setProposals);
  const deleteProposal = mk_del(setProposals,'Proposal');

  const addOnboarding    = mk_add(setOnboardings,'Onboarding');
  const updateOnboarding = mk_upd(setOnboardings);

  const addRecurring    = mk_add(setRecurringInvoices,'Recurring invoice');
  const updateRecurring = mk_upd(setRecurringInvoices);
  const deleteRecurring = mk_del(setRecurringInvoices,'Recurring invoice');

  const updateRevenueTarget = (up) => setRevenueTarget(p=>({...p,...up}));
  const updateSettings      = (up) => setSettings(p=>({...p,...up}));

  // Derived
  const mrr = useMemo(()=>clients.filter(c=>c.status==='Active').reduce((s,c)=>s+Number(c.mrr||0),0),[clients]);
  const activeClients = useMemo(()=>clients.filter(c=>c.status==='Active').length,[clients]);
  const pipelineValue = useMemo(()=>pipeline.filter(d=>!['Won','Lost'].includes(d.stage)).reduce((s,d)=>s+Number(d.value||0),0),[pipeline]);
  const leadsThisMonth = useMemo(()=>{
    const n=new Date();
    return leads.filter(l=>{const d=new Date(l.dateAdded||0);return d.getMonth()===n.getMonth()&&d.getFullYear()===n.getFullYear();}).length;
  },[leads]);

  // Churn risk calc for each client
  const churnRisk = useCallback((client) => {
    let score=0;
    if(client.healthScore<5) score+=40;
    else if(client.healthScore<7) score+=15;
    const overdueInvoice=transactions.some(t=>t.clientId===client.id&&t.status==='OVERDUE');
    if(overdueInvoice) score+=30;
    const daysSinceActivity=daysSince(client.lastActivity||client.startDate);
    if(daysSinceActivity>30) score+=20;
    else if(daysSinceActivity>15) score+=10;
    const months=Math.floor(daysSince(client.startDate)/30);
    if(months<2) score+=10; // new clients more likely to churn
    return score>=50?'HIGH':score>=25?'MEDIUM':'LOW';
  },[transactions]);

  // Agency scorecard
  const agencyScore = useMemo(()=>{
    const mrrScore=Math.min(100,Math.round((mrr/10000)*40));
    const retentionScore=activeClients>0?Math.round((clients.filter(c=>c.status==='Active'&&c.healthScore>=7).length/Math.max(1,activeClients))*25):0;
    const pipelineScore=Math.min(25,Math.round((pipelineValue/20000)*25));
    const taskDone=tasks.filter(t=>t.status==='DONE').length;
    const taskScore=tasks.length>0?Math.round((taskDone/tasks.length)*10):10;
    return Math.min(100,mrrScore+retentionScore+pipelineScore+taskScore);
  },[mrr,clients,activeClients,pipelineValue,tasks]);

  // System notifications
  const notifications = useMemo(()=>{
    const n=[];
    transactions.filter(t=>t.status==='OVERDUE').forEach(t=>n.push({type:'danger',msg:`Invoice ${t.invoiceNum} for ${t.clientName} is OVERDUE`,section:'revenue'}));
    clients.filter(c=>c.healthScore<5&&c.status==='Active').forEach(c=>n.push({type:'warn',msg:`${c.name} health score ${c.healthScore}/10 — at risk`,section:'clients'}));
    emailCampaigns.filter(c=>c.replyRate<3&&c.status==='Active').forEach(c=>n.push({type:'warn',msg:`"${c.name}" reply rate ${c.replyRate}% — below threshold`,section:'campaigns'}));
    leads.filter(l=>l.score>=9&&l.status==='Cold').forEach(l=>n.push({type:'info',msg:`High-score lead ${l.name} (${l.score}/10) needs outreach`,section:'leads'}));
    return n;
  },[transactions,clients,emailCampaigns,leads]);

  const ctx = {
    leads,clients,pipeline,transactions,expenses,emailCampaigns,adCampaigns,
    automations,content,team,tasks,competitors,proposals,onboardings,
    recurringInvoices,revenueTarget,settings,
    toasts,activeSection,setActiveSection,
    globalSearchOpen,setGlobalSearchOpen,
    quickAddOpen,setQuickAddOpen,
    notifOpen,setNotifOpen,
    shortcutsOpen,setShortcutsOpen,
    toast,mrr,activeClients,pipelineValue,leadsThisMonth,
    notifications,agencyScore,churnRisk,
    addLead,updateLead,deleteLead,bulkAddLeads,
    addClient,updateClient,deleteClient,
    addDeal,updateDeal,deleteDeal,
    addTransaction,updateTransaction,deleteTransaction,
    addExpense,deleteExpense,
    addEmailCampaign,updateEmailCampaign,
    addAdCampaign,updateAdCampaign,
    addAutomation,updateAutomation,deleteAutomation,
    addContent,updateContent,deleteContent,
    addTeamMember,updateTeamMember,deleteTeamMember,
    addTask,updateTask,deleteTask,
    addCompetitor,updateCompetitor,deleteCompetitor,
    addProposal,updateProposal,deleteProposal,
    addOnboarding,updateOnboarding,deleteOnboarding,
    addRecurring,updateRecurring,deleteRecurring,
    deleteEmailCampaign,deleteAdCampaign,updateExpense,
    updateRevenueTarget,updateSettings,
  };
  return <AppCtx.Provider value={ctx}>{children}</AppCtx.Provider>;
}
const useApp = () => useContext(AppCtx);

// ══ REUSABLE UI COMPONENTS ══

// Toast
function ToastContainer() {
  const {toasts}=useApp();
  return (
    <div className="toast-container">
      {toasts.map(t=>(
        <div key={t.id} className={`toast toast-${t.type}`}>
          <Ic n={t.type==='success'?'checkCircle':t.type==='error'?'xCircle':'alert'} s={14}
             c={t.type==='success'?C.green:t.type==='error'?C.red:t.type==='warn'?C.amber:C.blue}/>
          <span style={{fontSize:12}}>{t.msg}</span>
        </div>
      ))}
    </div>
  );
}

// Modal
function Modal({title,isOpen,onClose,children,size='md',onConfirm,confirmLabel='CONFIRM',danger=false}) {
  useEffect(()=>{
    if(!isOpen) return;
    const h=e=>{if(e.key==='Escape')onClose();};
    window.addEventListener('keydown',h);
    return ()=>window.removeEventListener('keydown',h);
  },[isOpen,onClose]);
  if(!isOpen) return null;
  const w=size==='xl'?1000:size==='lg'?780:size==='sm'?380:560;
  return (
    <div className="overlay" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="modal fade-in" style={{width:w,padding:24}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:20}}>
          <span className="head" style={{fontSize:13,color:C.gold,letterSpacing:'.1em'}}>{title}</span>
          <button className="btn btn-sm" onClick={onClose} style={{padding:'3px 6px'}}><Ic n="x" s={14}/></button>
        </div>
        {children}
        {onConfirm&&(
          <div style={{display:'flex',justifyContent:'flex-end',gap:8,marginTop:20,paddingTop:16,borderTop:`1px solid ${C.border}`}}>
            <button className="btn btn-sm" onClick={onClose}>CANCEL</button>
            <button className={`btn btn-sm ${danger?'btn-danger':'btn-gold'}`} onClick={onConfirm}>{confirmLabel}</button>
          </div>
        )}
      </div>
    </div>
  );
}

// Drawer
function Drawer({isOpen,onClose,title,children}) {
  useEffect(()=>{
    if(!isOpen) return;
    const h=e=>{if(e.key==='Escape')onClose();};
    window.addEventListener('keydown',h);
    return ()=>window.removeEventListener('keydown',h);
  },[isOpen,onClose]);
  if(!isOpen) return null;
  return (
    <>
      <div style={{position:'fixed',inset:0,background:'rgba(0,0,0,.5)',zIndex:890}} onClick={onClose}/>
      <div className="drawer slide-in">
        <div style={{padding:'14px 20px',borderBottom:`1px solid ${C.border}`,display:'flex',justifyContent:'space-between',alignItems:'center',position:'sticky',top:0,background:C.s1,zIndex:2}}>
          <span className="head" style={{fontSize:12,color:C.gold,letterSpacing:'.1em'}}>{title}</span>
          <button className="btn btn-sm" onClick={onClose}><Ic n="x" s={14}/></button>
        </div>
        <div style={{padding:20}}>{children}</div>
      </div>
    </>
  );
}

// Confirm dialog
function Confirm({msg,onYes,onNo}) {
  return (
    <div className="confirm-overlay">
      <div className="card" style={{padding:24,width:380}}>
        <div style={{display:'flex',gap:12,alignItems:'flex-start',marginBottom:20}}>
          <Ic n="alert" s={20} c={C.red}/>
          <div>
            <div style={{fontWeight:600,marginBottom:6}}>Confirm Action</div>
            <div style={{fontSize:13,color:C.text2}}>{msg}</div>
          </div>
        </div>
        <div style={{display:'flex',gap:8,justifyContent:'flex-end'}}>
          <button className="btn btn-sm" onClick={onNo}>CANCEL</button>
          <button className="btn btn-sm btn-danger" onClick={onYes}>CONFIRM</button>
        </div>
      </div>
    </div>
  );
}

// StatusBadge
function StatusBadge({status,small=false}) {
  const color=STATUS_COLORS[status]||C.muted;
  return (
    <span style={{display:'inline-flex',alignItems:'center',gap:5,fontFamily:'JetBrains Mono,monospace',fontSize:small?9:10,color,textTransform:'uppercase',letterSpacing:'.08em'}}>
      <span className="dot" style={{background:color,width:small?5:7,height:small?5:7}}/>
      {status}
    </span>
  );
}

// NicheBadge
function NicheBadge({niche}) {
  const c=NICHE_COLORS[niche]||C.muted;
  return <span className="badge" style={{background:`${c}20`,color:c,border:`1px solid ${c}33`}}>{niche}</span>;
}

// ScoreBadge
function ScoreBadge({score}) {
  const c=scoreColor(score);
  return <span className="badge" style={{background:`${c}22`,color:c,border:`1px solid ${c}44`}}>{score} — {scoreLabel(score)}</span>;
}

// StatCard — fixed: sparkline data safe
function StatCard({label,value,sub,trend,trendValue,sparkData,prefix='',suffix=''}) {
  const up=trend==='up';
  const tc=up?C.green:trend==='down'?C.red:C.muted;
  const safeData=Array.isArray(sparkData)&&sparkData.length>1?sparkData:null;
  return (
    <div className="card card-gold" style={{padding:16,flex:1,minWidth:0}}>
      <div className="section-label" style={{marginBottom:8}}>{label}</div>
      <div className="big-num" style={{marginBottom:4}}>{prefix}{value}{suffix}</div>
      {sub&&<div style={{fontSize:11,color:C.muted,marginBottom:6}}>{sub}</div>}
      {trendValue!=null&&(
        <div style={{display:'flex',alignItems:'center',gap:4,fontFamily:'JetBrains Mono,monospace',fontSize:11,color:tc}}>
          <Ic n={up?'arrowUp':'arrowDown'} s={12} c={tc}/>
          <span>{trendValue}%</span>
          <span style={{color:C.muted,fontSize:9}}>vs last mo</span>
        </div>
      )}
      {safeData&&(
        <div style={{marginTop:8}}>
          <ResponsiveContainer width="100%" height={30}>
            <AreaChart data={safeData}>
              <Area type="monotone" dataKey="v" stroke={C.gold} fill={`${C.gold}20`} strokeWidth={1.5} dot={false}/>
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}

// ProgressBar — fixed: accepts style prop
function ProgressBar({value,max=100,color=C.gold,label,height=4,style:st}) {
  const pct=Math.min(100,Math.max(0,Math.round((Number(value)||0)/Math.max(1,Number(max))*100)));
  return (
    <div style={st}>
      {label&&<div style={{display:'flex',justifyContent:'space-between',fontSize:11,color:C.muted,marginBottom:4}}><span>{label}</span><span className="mono">{pct}%</span></div>}
      <div className="progress-bar" style={{height}}>
        <div className="progress-fill" style={{width:`${pct}%`,background:color}}/>
      </div>
    </div>
  );
}

// SectionHeader
function SH({title,children}) {
  return (
    <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:20,paddingBottom:12,borderBottom:`1px solid ${C.border}`}}>
      <span className="head" style={{fontSize:14,color:C.gold,letterSpacing:'.12em'}}>{title}</span>
      <div style={{display:'flex',gap:8,alignItems:'center'}}>{children}</div>
    </div>
  );
}

// Field
function F({label,children,style:st}) {
  return (
    <div style={{display:'flex',flexDirection:'column',gap:4,...st}}>
      <label className="label">{label}</label>
      {children}
    </div>
  );
}

// VirtualTable — high performance
function VirtualTable({columns,data=[],onRowClick,rowH=44,height=440,selectable=false,selectedIds=[],onSelectChange,actions}) {
  const [scrollTop,setScrollTop]=useState(0);
  const [sortKey,setSortKey]=useState(null);
  const [sortDir,setSortDir]=useState('asc');
  const ref=useRef();

  const sorted=useMemo(()=>{
    if(!sortKey) return data;
    return [...data].sort((a,b)=>{
      const av=a[sortKey],bv=b[sortKey];
      if(av==null) return 1; if(bv==null) return -1;
      const cmp=typeof av==='number'?av-bv:String(av).localeCompare(String(bv));
      return sortDir==='asc'?cmp:-cmp;
    });
  },[data,sortKey,sortDir]);

  const total=sorted.length*rowH;
  const vis=Math.ceil(height/rowH)+3;
  const startIdx=Math.max(0,Math.floor(scrollTop/rowH)-1);
  const rows=sorted.slice(startIdx,startIdx+vis);

  const handleSort=k=>{
    if(sortKey===k) setSortDir(d=>d==='asc'?'desc':'asc');
    else{setSortKey(k);setSortDir('asc');}
  };

  return (
    <div style={{border:`1px solid ${C.border}`,borderRadius:2,overflow:'hidden'}}>
      <div style={{overflowX:'auto'}}>
        <table style={{width:'100%',borderCollapse:'collapse',tableLayout:'fixed'}}>
          <thead style={{background:C.s2,position:'sticky',top:0,zIndex:5}}>
            <tr>
              {selectable&&<th style={{width:36,padding:'8px 12px'}}><input type="checkbox" checked={selectedIds.length===data.length&&data.length>0} onChange={()=>onSelectChange(selectedIds.length===data.length?[]:data.map(r=>r.id))}/></th>}
              {columns.map(col=>(
                <th key={col.key||col.label} className="th" style={{width:col.w}} onClick={()=>col.sortable!==false&&col.key&&handleSort(col.key)}>
                  {col.label}{sortKey===col.key&&<span style={{marginLeft:4}}>{sortDir==='asc'?'↑':'↓'}</span>}
                </th>
              ))}
              {actions&&<th className="th" style={{width:90}}>ACTIONS</th>}
            </tr>
          </thead>
        </table>
      </div>
      <div ref={ref} style={{height,overflowY:'auto'}} onScroll={e=>setScrollTop(e.currentTarget.scrollTop)}>
        <div style={{height:total,position:'relative'}}>
          <table style={{width:'100%',borderCollapse:'collapse',tableLayout:'fixed',position:'absolute',top:startIdx*rowH}}>
            <tbody>
              {rows.map((row,i)=>(
                <tr key={row.id||i} className="tr row-hover" style={{cursor:onRowClick?'pointer':undefined,height:rowH}} onClick={()=>onRowClick&&onRowClick(row)}>
                  {selectable&&<td style={{width:36,padding:'9px 12px'}} onClick={e=>e.stopPropagation()}><input type="checkbox" checked={selectedIds.includes(row.id)} onChange={()=>onSelectChange(selectedIds.includes(row.id)?selectedIds.filter(id=>id!==row.id):[...selectedIds,row.id])}/></td>}
                  {columns.map(col=>(
                    <td key={col.key||col.label} className="td" style={{width:col.w,overflow:'hidden'}}>
                      {col.render?col.render(row):<span className="truncate">{String(row[col.key]||'—')}</span>}
                    </td>
                  ))}
                  {actions&&<td className="td" style={{width:90}} onClick={e=>e.stopPropagation()}>{actions(row)}</td>}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// Inline tabs helper
function Tabs({tabs,active,onChange}) {
  return (
    <div style={{display:'flex',gap:0,borderBottom:`1px solid ${C.border}`,marginBottom:20}}>
      {tabs.map(([id,label])=><button key={id} className={`tab ${active===id?'active':''}`} onClick={()=>onChange(id)}>{label}</button>)}
    </div>
  );
}
// ══════════════════════════════════════════════════════════
// C: OVERVIEW + LEADS + PIPELINE
// ══════════════════════════════════════════════════════════

// ── OVERVIEW ──
function OverviewSection() {
  const {leads,clients,pipeline,transactions,expenses,emailCampaigns,adCampaigns,mrr,activeClients,pipelineValue,leadsThisMonth,agencyScore,revenueTarget,notifications,setActiveSection}=useApp();
  const expMTD=useMemo(()=>{const n=new Date();return expenses.filter(e=>{const d=new Date(e.date);return d.getMonth()===n.getMonth();}).reduce((s,e)=>s+Number(e.amount||0),0);},[expenses]);
  const revMTD=useMemo(()=>{const n=new Date();return transactions.filter(t=>t.status==='PAID'&&new Date(t.date).getMonth()===n.getMonth()).reduce((s,t)=>s+Number(t.amount||0),0);},[transactions]);
  const netProfit=revMTD-expMTD;
  const adSpend=adCampaigns.reduce((s,c)=>s+(Number(c.totalSpend||0)/Math.max(1,c.weeks?.length||1)),0);
  const mrrSpark=MRR_DATA.map(d=>({v:d.mrr}));
  const leadSources=leads.reduce((acc,l)=>{acc[l.source]=(acc[l.source]||0)+1;return acc;},{});
  const pieData=Object.entries(leadSources).map(([name,value])=>({name,value}));
  const PIE_COLORS=[C.gold,C.blue,C.green,C.purple,C.amber,C.red];
  const targetPct=revenueTarget.target>0?Math.min(100,Math.round((mrr/revenueTarget.target)*100)):0;
  const recentLeads=[...leads].sort((a,b)=>new Date(b.dateAdded)-new Date(a.dateAdded)).slice(0,8);
  const recentPipeline=[...pipeline].sort((a,b)=>new Date(b.lastActivity||0)-new Date(a.lastActivity||0)).slice(0,8);

  return (
    <div style={{padding:24,overflowY:'auto',height:'100%'}} className="fade-in">
      <SH title="COMMAND OVERVIEW">
        <span className="mono" style={{fontSize:10,color:C.muted}}>LIVE · {new Date().toLocaleTimeString()}</span>
      </SH>

      {/* AGENCY SCORECARD + REVENUE TARGET */}
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12,marginBottom:20}}>
        <div className="card" style={{padding:16,display:'flex',gap:16,alignItems:'center'}}>
          <div style={{position:'relative',width:80,height:80,flexShrink:0}}>
            <svg viewBox="0 0 80 80" style={{transform:'rotate(-90deg)'}}>
              <circle cx="40" cy="40" r="34" fill="none" stroke={C.border} strokeWidth="6"/>
              <circle cx="40" cy="40" r="34" fill="none" stroke={agencyScore>=70?C.green:agencyScore>=40?C.amber:C.red} strokeWidth="6"
                strokeDasharray={`${(agencyScore/100)*213.6} 213.6`} strokeLinecap="round"/>
            </svg>
            <div style={{position:'absolute',inset:0,display:'flex',alignItems:'center',justifyContent:'center'}}>
              <span className="mono" style={{fontSize:18,fontWeight:700,color:agencyScore>=70?C.green:agencyScore>=40?C.amber:C.red}}>{agencyScore}</span>
            </div>
          </div>
          <div>
            <div className="section-label" style={{marginBottom:4}}>AGENCY HEALTH SCORE</div>
            <div style={{fontSize:11,color:C.text2,lineHeight:1.6}}>
              MRR progress, client retention,<br/>pipeline velocity, task completion
            </div>
            <div style={{fontSize:10,color:agencyScore>=70?C.green:agencyScore>=40?C.amber:C.red,marginTop:4,fontFamily:'JetBrains Mono'}}>{agencyScore>=70?'EXCELLENT':agencyScore>=40?'GOOD — GROWING':'NEEDS ATTENTION'}</div>
          </div>
        </div>
        <div className="card" style={{padding:16}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:10}}>
            <div className="section-label">REVENUE TARGET</div>
            <span className="mono" style={{fontSize:11,color:C.gold}}>{targetPct}%</span>
          </div>
          <div style={{marginBottom:8}}>
            <ProgressBar value={mrr} max={revenueTarget.target} color={targetPct>=100?C.green:targetPct>=60?C.amber:C.gold} height={8}/>
          </div>
          <div style={{display:'flex',justifyContent:'space-between',fontSize:11}}>
            <span style={{color:C.muted}}>Current: <span className="mono" style={{color:C.gold}}>{fmt$(mrr)}</span></span>
            <span style={{color:C.muted}}>Goal: <span className="mono" style={{color:C.text2}}>{fmt$(revenueTarget.target)}</span></span>
          </div>
          <div style={{fontSize:10,color:C.muted,marginTop:4}}>{revenueTarget.label}{revenueTarget.deadline&&` · By ${fmtDate(revenueTarget.deadline)}`}</div>
          <div style={{fontSize:11,color:C.green,marginTop:4}}>Need {fmt$(Math.max(0,revenueTarget.target-mrr))} more MRR</div>
        </div>
      </div>

      {/* KPI CARDS */}
      <div style={{display:'flex',gap:12,marginBottom:20}}>
        <StatCard label="TOTAL MRR" value={fmt$(mrr)} sub="Monthly recurring" trend="up" trendValue={14} sparkData={mrrSpark}/>
        <StatCard label="ACTIVE CLIENTS" value={activeClients} sub="Currently retained" trend="up" trendValue={0}/>
        <StatCard label="PIPELINE VALUE" value={fmtK(pipelineValue)} sub="Open deals" trend="up" trendValue={22}/>
        <StatCard label="LEADS THIS MONTH" value={leadsThisMonth} sub="New leads" trend="up" trendValue={8}/>
        <StatCard label="AD SPEND MTD" value={fmt$(Math.round(adSpend))} sub="Across campaigns"/>
        <StatCard label="NET PROFIT MTD" value={fmt$(netProfit)} sub="Rev minus expenses" trend={netProfit>=0?'up':'down'} trendValue={Math.abs(Math.round(revMTD>0?(netProfit/revMTD)*100:0))}/>
      </div>

      {/* CHARTS */}
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:12,marginBottom:20}}>
        <div className="card" style={{padding:16}}>
          <div className="section-label" style={{marginBottom:12}}>MRR GROWTH — 6 MONTHS</div>
          <ResponsiveContainer width="100%" height={170}>
            <AreaChart data={MRR_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.border}/>
              <XAxis dataKey="month" tick={{fill:C.muted,fontSize:10,fontFamily:'JetBrains Mono'}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fill:C.muted,fontSize:10,fontFamily:'JetBrains Mono'}} axisLine={false} tickLine={false} tickFormatter={v=>`$${v/1000}k`}/>
              <Tooltip contentStyle={{background:C.s2,border:`1px solid ${C.border}`,borderRadius:2,fontSize:11}} formatter={v=>[fmt$(v),'MRR']}/>
              <Area type="monotone" dataKey="mrr" stroke={C.gold} fill={`${C.gold}22`} strokeWidth={2} dot={{fill:C.gold,r:3}}/>
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="card" style={{padding:16}}>
          <div className="section-label" style={{marginBottom:12}}>REVENUE VS EXPENSES</div>
          <ResponsiveContainer width="100%" height={170}>
            <BarChart data={MRR_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.border}/>
              <XAxis dataKey="month" tick={{fill:C.muted,fontSize:10,fontFamily:'JetBrains Mono'}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fill:C.muted,fontSize:10,fontFamily:'JetBrains Mono'}} axisLine={false} tickLine={false} tickFormatter={v=>`$${v/1000}k`}/>
              <Tooltip contentStyle={{background:C.s2,border:`1px solid ${C.border}`,borderRadius:2,fontSize:11}}/>
              <Bar dataKey="mrr" fill={C.gold} name="Revenue" radius={[2,2,0,0]}/>
              <Bar dataKey="exp" fill={C.red} name="Expenses" radius={[2,2,0,0]}/>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="card" style={{padding:16}}>
          <div className="section-label" style={{marginBottom:12}}>LEAD SOURCES</div>
          {pieData.length>0?(
            <ResponsiveContainer width="100%" height={170}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={40} outerRadius={65} paddingAngle={2} dataKey="value">
                  {pieData.map((_,i)=><Cell key={i} fill={PIE_COLORS[i%PIE_COLORS.length]}/>)}
                </Pie>
                <Tooltip contentStyle={{background:C.s2,border:`1px solid ${C.border}`,borderRadius:2,fontSize:11}}/>
                <Legend iconType="circle" iconSize={7} wrapperStyle={{fontSize:9,fontFamily:'JetBrains Mono'}}/>
              </PieChart>
            </ResponsiveContainer>
          ):(
            <div className="empty-state" style={{height:170}}><div style={{fontSize:11,color:C.muted}}>No lead data yet</div></div>
          )}
        </div>
      </div>

      {/* ACTIVITY FEEDS */}
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:12}}>
        <div className="card" style={{padding:16}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:12}}>
            <div className="section-label">RECENT LEADS</div>
            <button className="btn btn-sm" onClick={()=>setActiveSection('leads')}>VIEW ALL</button>
          </div>
          {recentLeads.length===0?<div style={{fontSize:11,color:C.muted,textAlign:'center',padding:20}}>No leads yet</div>:(
            recentLeads.map(l=>(
              <div key={l.id} className="tr" style={{padding:'7px 0',display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                <div><div style={{fontSize:12,fontWeight:600}}>{l.name}</div><div style={{fontSize:10,color:C.muted}}>{l.niche} · {l.city}</div></div>
                <ScoreBadge score={l.score}/>
              </div>
            ))
          )}
        </div>
        <div className="card" style={{padding:16}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:12}}>
            <div className="section-label">PIPELINE ACTIVITY</div>
            <button className="btn btn-sm" onClick={()=>setActiveSection('pipeline')}>VIEW ALL</button>
          </div>
          {recentPipeline.length===0?<div style={{fontSize:11,color:C.muted,textAlign:'center',padding:20}}>No deals yet</div>:(
            recentPipeline.map(d=>(
              <div key={d.id} className="tr" style={{padding:'7px 0'}}>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start'}}>
                  <div><div style={{fontSize:12,fontWeight:600}}>{d.businessName}</div><div style={{fontSize:10,color:C.muted}}>{d.stage} · {fmtShort(d.lastActivity)}</div></div>
                  <span className="mono" style={{fontSize:12,color:C.gold}}>{fmt$(d.value)}</span>
                </div>
              </div>
            ))
          )}
        </div>
        <div className="card" style={{padding:16}}>
          <div className="section-label" style={{marginBottom:12}}>SYSTEM ALERTS ({notifications.length})</div>
          {notifications.length===0?(
            <div style={{display:'flex',flexDirection:'column',alignItems:'center',padding:'24px 0',gap:8}}>
              <Ic n="checkCircle" s={24} c={C.green}/>
              <div style={{fontSize:11,color:C.muted}}>All systems nominal</div>
            </div>
          ):(
            notifications.slice(0,8).map((n,i)=>(
              <div key={i} className="tr" style={{padding:'7px 0',display:'flex',gap:8,alignItems:'flex-start'}}>
                <Ic n="alert" s={13} c={n.type==='danger'?C.red:C.amber} style={{marginTop:1,flexShrink:0}}/>
                <div style={{fontSize:11,color:n.type==='danger'?C.red:C.amber}}>{n.msg}</div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

// ── LEADS ──
function LeadsSection() {
  const {leads,addLead,updateLead,deleteLead,bulkAddLeads,toast}=useApp();
  const [search,setSearch]=useState('');
  const [dSearch,setDSearch]=useState('');
  const [fNiche,setFNiche]=useState('All');
  const [fStatus,setFStatus]=useState('All');
  const [fScore,setFScore]=useState('All');
  const [fSource,setFSource]=useState('All');
  const [selIds,setSelIds]=useState([]);
  const [importOpen,setImportOpen]=useState(false);
  const [addOpen,setAddOpen]=useState(false);
  const [editLead,setEditLead]=useState(null);
  const [drawerLead,setDrawerLead]=useState(null);
  const [confirm,setConfirm]=useState(null);

  useEffect(()=>{const t=setTimeout(()=>setDSearch(search),300);return()=>clearTimeout(t);},[search]);

  const filtered=useMemo(()=>leads.filter(l=>{
    if(fNiche!=='All'&&l.niche!==fNiche) return false;
    if(fStatus!=='All'&&l.status!==fStatus) return false;
    if(fScore==='High'&&l.score<8) return false;
    if(fScore==='Medium'&&(l.score<5||l.score>7)) return false;
    if(fScore==='Low'&&l.score>4) return false;
    if(fSource!=='All'&&l.source!==fSource) return false;
    if(dSearch){const q=dSearch.toLowerCase();return (l.name||'').toLowerCase().includes(q)||(l.email||'').toLowerCase().includes(q)||(l.businessName||'').toLowerCase().includes(q)||(l.city||'').toLowerCase().includes(q);}
    return true;
  }),[leads,fNiche,fStatus,fScore,fSource,dSearch]);

  const distrib=useMemo(()=>({high:leads.filter(l=>l.score>=8).length,med:leads.filter(l=>l.score>=5&&l.score<8).length,low:leads.filter(l=>l.score<5).length}),[leads]);

  const cols=[
    {key:'score',label:'SCORE',w:90,render:r=><ScoreBadge score={r.score}/>},
    {key:'name',label:'NAME',w:140,render:r=><div><div style={{fontSize:12,fontWeight:600,marginBottom:1}}>{r.name}</div><div style={{fontSize:10,color:C.muted}}>{r.city}, {r.state}</div></div>},
    {key:'businessName',label:'BUSINESS',w:160,render:r=><span className="truncate">{r.businessName}</span>},
    {key:'niche',label:'NICHE',w:100,render:r=><NicheBadge niche={r.niche}/>},
    {key:'email',label:'EMAIL',w:170,render:r=><span style={{fontSize:11,color:C.text2}} className="truncate">{r.email}</span>},
    {key:'status',label:'STATUS',w:110,render:r=><StatusBadge status={r.status}/>},
    {key:'source',label:'SOURCE',w:110,render:r=><span style={{fontSize:10,color:C.muted,fontFamily:'JetBrains Mono'}}>{r.source}</span>},
    {key:'dateAdded',label:'ADDED',w:90,render:r=><span className="mono" style={{fontSize:10,color:C.muted}}>{fmtShort(r.dateAdded)}</span>},
    {key:'lastContacted',label:'LAST CONTACT',w:110,render:r=><span className="mono" style={{fontSize:10,color:C.muted}}>{r.lastContacted?fmtShort(r.lastContacted):'—'}</span>},
  ];

  return (
    <div style={{padding:24,height:'100%',display:'flex',flexDirection:'column',gap:14,overflow:'hidden'}} className="fade-in">
      <SH title="LEAD INTELLIGENCE DATABASE">
        <button className="btn" onClick={()=>exportCSV(filtered,'leads.csv',[{label:'Name',key:'name'},{label:'Business',key:'businessName'},{label:'Email',key:'email'},{label:'Phone',key:'phone'},{label:'Niche',key:'niche'},{label:'Score',key:'score'},{label:'Status',key:'status'},{label:'City',key:'city'},{label:'Source',key:'source'}])}><Ic n="download" s={13}/>EXPORT</button>
        <button className="btn btn-gold" onClick={()=>setImportOpen(true)}><Ic n="upload" s={13}/>IMPORT LEADS</button>
      </SH>
      <div style={{display:'flex',gap:10,alignItems:'center',flexWrap:'wrap',flexShrink:0}}>
        <div style={{position:'relative',flex:1,minWidth:200}}>
          <Ic n="search" s={13} c={C.muted} style={{position:'absolute',left:10,top:'50%',transform:'translateY(-50%)'}}/>
          <input className="input" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search name, email, business, city..." style={{paddingLeft:32}}/>
        </div>
        {[['Niche',fNiche,setFNiche,['All',...NICHES]],['Status',fStatus,setFStatus,['All',...LEAD_STATUS]],['Score',fScore,setFScore,['All','High','Medium','Low']],['Source',fSource,setFSource,['All',...LEAD_SOURCES]]].map(([lbl,val,set,opts])=>(
          <select key={lbl} className="select" style={{width:'auto'}} value={val} onChange={e=>set(e.target.value)}>
            {opts.map(o=><option key={o}>{o}</option>)}
          </select>
        ))}
        <span className="mono" style={{fontSize:10,color:C.muted,whiteSpace:'nowrap'}}>{filtered.length}/{leads.length}</span>
        <button className="btn btn-sm" onClick={()=>setAddOpen(true)}><Ic n="plus" s={13}/>ADD</button>
      </div>
      <div style={{display:'flex',gap:16,alignItems:'center',flexShrink:0}}>
        <span className="mono" style={{fontSize:9,color:C.muted}}>DISTRIBUTION:</span>
        {[['HIGH (8-10)',distrib.high,C.green],['MED (5-7)',distrib.med,C.amber],['LOW (1-4)',distrib.low,C.red]].map(([l,v,c])=>(
          <span key={l} style={{fontSize:11,color:c}}>{l}: <strong>{v}</strong></span>
        ))}
      </div>
      <div style={{flex:1,minHeight:0,overflowY:'auto'}}>
        {filtered.length===0?(
          <div className="empty-state"><Ic n="users" s={40} c={C.muted}/><div style={{fontSize:14,color:C.muted}}>No leads match filters</div></div>
        ):(
          <VirtualTable columns={cols} data={filtered} onRowClick={setDrawerLead}
            selectable selectedIds={selIds} onSelectChange={setSelIds} height={360}
            actions={row=>(
              <div style={{display:'flex',gap:4}}>
                <button className="btn btn-sm" style={{padding:'3px 6px'}} onClick={()=>setEditLead(row)}><Ic n="edit" s={12}/></button>
                <button className="btn btn-sm btn-danger" style={{padding:'3px 6px'}} onClick={()=>setConfirm(row.id)}><Ic n="trash" s={12}/></button>
              </div>
            )}
          />
        )}
      </div>
      {selIds.length>0&&(
        <div style={{background:C.s2,border:`1px solid ${C.gold}`,borderRadius:2,padding:'8px 16px',display:'flex',gap:12,alignItems:'center',flexShrink:0}}>
          <span className="mono" style={{fontSize:11,color:C.gold}}>{selIds.length} SELECTED</span>
          <select className="select" style={{width:'auto',padding:'3px 8px',fontSize:10}} onChange={e=>{if(!e.target.value) return;selIds.forEach(id=>updateLead(id,{status:e.target.value}));toast(`Updated ${selIds.length} leads`,'success');setSelIds([]);e.target.value='';}}><option value="">CHANGE STATUS...</option>{LEAD_STATUS.map(s=><option key={s}>{s}</option>)}</select>
          <button className="btn btn-sm" onClick={()=>exportCSV(leads.filter(l=>selIds.includes(l.id)),'selected_leads.csv',[{label:'Name',key:'name'},{label:'Email',key:'email'},{label:'Phone',key:'phone'}])}><Ic n="download" s={12}/>EXPORT</button>
          <button className="btn btn-sm btn-danger" onClick={()=>{selIds.forEach(id=>deleteLead(id));setSelIds([]);}}><Ic n="trash" s={12}/>DELETE</button>
          <button className="btn btn-sm" onClick={()=>setSelIds([])}>CLEAR</button>
        </div>
      )}
      <LeadImportModal isOpen={importOpen} onClose={()=>setImportOpen(false)} onImport={arr=>{bulkAddLeads(arr);setImportOpen(false);}}/>
      <LeadFormModal isOpen={addOpen} onClose={()=>setAddOpen(false)} lead={null}/>
      {editLead&&<LeadFormModal isOpen={true} onClose={()=>setEditLead(null)} lead={editLead}/>}
      {confirm&&<Confirm msg="Delete this lead?" onYes={()=>{deleteLead(confirm);setConfirm(null);}} onNo={()=>setConfirm(null)}/>}
      <LeadDrawer lead={drawerLead} onClose={()=>setDrawerLead(null)}/>
    </div>
  );
}

function LeadFormModal({isOpen,onClose,lead}) {
  const {addLead,updateLead,toast}=useApp();
  const blank={name:'',businessName:'',email:'',phone:'',city:'',state:'',niche:'Dental',rating:4,reviews:0,website:'',source:'Google Maps',score:5,status:'Cold',notes:'',tags:'',dateAdded:today(),lastContacted:null};
  const [form,setForm]=useState(lead||blank);
  useEffect(()=>{setForm(lead||blank);},[isOpen]);
  const f=k=>e=>setForm(p=>({...p,[k]:e.target.value}));
  const save=()=>{
    if(!form.name&&!form.businessName){toast('Name or business required','error');return;}
    lead?updateLead(lead.id,form):addLead(form);
    onClose();
  };
  return (
    <Modal title={lead?'EDIT LEAD':'ADD LEAD'} isOpen={isOpen} onClose={onClose} onConfirm={save} confirmLabel={lead?'SAVE CHANGES':'ADD LEAD'}>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
        <F label="Full Name"><input className="input" value={form.name} onChange={f('name')}/></F>
        <F label="Business Name"><input className="input" value={form.businessName} onChange={f('businessName')}/></F>
        <F label="Email"><input className="input" value={form.email} onChange={f('email')}/></F>
        <F label="Phone"><input className="input" value={form.phone} onChange={f('phone')}/></F>
        <F label="City"><input className="input" value={form.city} onChange={f('city')}/></F>
        <F label="State"><input className="input" value={form.state} onChange={f('state')}/></F>
        <F label="Niche"><select className="select" value={form.niche} onChange={f('niche')}>{NICHES.map(n=><option key={n}>{n}</option>)}</select></F>
        <F label="Source"><select className="select" value={form.source} onChange={f('source')}>{LEAD_SOURCES.map(s=><option key={s}>{s}</option>)}</select></F>
        <F label={`Score: ${form.score}/10`}><input type="range" min={1} max={10} value={form.score} onChange={f('score')} style={{width:'100%'}}/></F>
        <F label="Status"><select className="select" value={form.status} onChange={f('status')}>{LEAD_STATUS.map(s=><option key={s}>{s}</option>)}</select></F>
        <F label="Website"><input className="input" value={form.website} onChange={f('website')}/></F>
        <F label="Google Rating"><input className="input" type="number" min={1} max={5} step={0.1} value={form.rating} onChange={f('rating')}/></F>
      </div>
      <F label="Notes" style={{marginTop:12}}><textarea className="textarea" rows={2} value={form.notes} onChange={f('notes')}/></F>
    </Modal>
  );
}

function LeadImportModal({isOpen,onClose,onImport}) {
  const [tab,setTab]=useState('csv');
  const [pasteText,setPasteText]=useState('');
  const [parsed,setParsed]=useState([]);
  const [step,setStep]=useState(1);
  const [progress,setProgress]=useState(0);
  const [processing,setProcessing]=useState(false);
  const [done,setDone]=useState(false);
  const [defScore,setDefScore]=useState(5);
  const [defStatus,setDefStatus]=useState('Cold');
  const [defSource,setDefSource]=useState('Google Maps');
  const fileRef=useRef();

  const parseCSV=(text)=>{
    const lines=text.trim().split('\n');
    if(lines.length<2) return [];
    const rawHdrs=lines[0].split(',').map(h=>h.trim().replace(/"/g,'').toLowerCase().replace(/\s+/g,'_'));
    const MAP={business_name:'businessName',email_address:'email',phone_number:'phone',google_rating:'rating',review_count:'reviews',num_reviews:'reviews',clinic_name:'businessName',company:'businessName',mobile:'phone',stars:'rating'};
    return lines.slice(1).map(line=>{
      const vals=line.match(/"[^"]*"|[^,]+/g)||line.split(',');
      const row={};
      rawHdrs.forEach((h,j)=>{const k=MAP[h]||h;row[k]=(vals[j]||'').replace(/"/g,'').trim();});
      return (row.name||row.businessName||row.email)?row:null;
    }).filter(Boolean);
  };

  const doImport=async()=>{
    setProcessing(true);setProgress(0);
    const total=parsed.length;
    const results=[];
    for(let i=0;i<total;i+=100){
      await new Promise(r=>setTimeout(r,50));
      const batch=parsed.slice(i,i+100).map(r=>({
        name:r.name||'',businessName:r.businessName||r.company||'',
        email:r.email||'',phone:r.phone||'',city:r.city||'',state:r.state||'',
        niche:r.niche||'Other',rating:parseFloat(r.rating)||0,reviews:parseInt(r.reviews)||0,
        website:r.website||'',source:defSource,score:parseInt(r.score)||defScore,
        status:defStatus,notes:r.notes||'',tags:r.tags||'',dateAdded:today(),lastContacted:null,
      }));
      results.push(...batch);
      setProgress(Math.min(99,Math.round(((i+100)/total)*100)));
    }
    setProgress(100);setProcessing(false);setDone(true);
    onImport(results);
  };

  const reset=()=>{setStep(1);setPasteText('');setParsed([]);setProgress(0);setProcessing(false);setDone(false);};
  if(!isOpen) return null;

  return (
    <Modal title="BULK LEAD IMPORT" isOpen={isOpen} onClose={()=>{reset();onClose();}} size="lg">
      {done?(
        <div style={{textAlign:'center',padding:32}}>
          <Ic n="checkCircle" s={48} c={C.green} style={{marginBottom:16}}/>
          <div className="head" style={{fontSize:18,color:C.gold,marginBottom:8}}>IMPORT COMPLETE</div>
          <div className="mono" style={{fontSize:13,color:C.text2,marginBottom:4}}>{parsed.length} leads imported</div>
          <button className="btn btn-gold" style={{marginTop:16}} onClick={()=>{reset();onClose();}}>DONE</button>
        </div>
      ):step===1?(
        <div>
          <Tabs tabs={[['csv','CSV FILE'],['paste','PASTE DATA'],['manual','MANUAL']]} active={tab} onChange={setTab}/>
          {tab==='csv'&&(
            <div onClick={()=>fileRef.current.click()} onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();const f=e.dataTransfer.files[0];if(f){const r=new FileReader();r.onload=ev=>{const rows=parseCSV(ev.target.result);if(rows.length>0){setParsed(rows);setStep(2);}};r.readAsText(f);}}}
              style={{border:`2px dashed ${C.gold}`,borderRadius:2,padding:48,textAlign:'center',cursor:'pointer'}}>
              <Ic n="upload" s={36} c={C.goldDim} style={{marginBottom:12}}/>
              <div style={{color:C.gold,fontFamily:'JetBrains Mono',fontSize:13,marginBottom:6}}>Drag CSV here or click to browse</div>
              <div style={{color:C.muted,fontSize:11}}>CSV files up to 500MB · name, email, phone, niche, city...</div>
              <input ref={fileRef} type="file" accept=".csv" style={{display:'none'}} onChange={e=>{const f=e.target.files[0];if(f){const r=new FileReader();r.onload=ev=>{const rows=parseCSV(ev.target.result);if(rows.length>0){setParsed(rows);setStep(2);}};r.readAsText(f);}}}/>
            </div>
          )}
          {tab==='paste'&&(
            <div>
              <F label="PASTE CSV OR JSON ARRAY">
                <textarea className="textarea" rows={10} value={pasteText} onChange={e=>setPasteText(e.target.value)} placeholder={'name,email,phone,niche,city\nJohn Smith,john@clinic.com,(212)555-0000,Dental,New York\n...\n\nOR paste JSON: [{"name":"John","email":"...",...}]'}/>
              </F>
              <button className="btn btn-gold" style={{marginTop:12}} onClick={()=>{
                let rows;
                try{const t=pasteText.trim();if(t.startsWith('['))rows=JSON.parse(t);else rows=parseCSV(pasteText);}catch{rows=[];}
                if(rows.length>0){setParsed(rows);setStep(2);}
              }}>PARSE ({pasteText.split('\n').length-1} ROWS DETECTED)</button>
            </div>
          )}
          {tab==='manual'&&<LeadFormModal isOpen={true} onClose={onClose} lead={null}/>}
        </div>
      ):(
        <div>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:14}}>
            <span className="mono" style={{fontSize:12,color:C.gold}}>{parsed.length} ROWS PARSED</span>
            <button className="btn btn-sm" onClick={reset}>START OVER</button>
          </div>
          <div style={{border:`1px solid ${C.border}`,borderRadius:2,overflow:'hidden',marginBottom:16}}>
            <table style={{width:'100%',borderCollapse:'collapse',fontSize:11}}>
              <thead style={{background:C.s2}}><tr>{['Name','Business','Email','Niche','Score'].map(h=><th key={h} className="th">{h}</th>)}</tr></thead>
              <tbody>{parsed.slice(0,5).map((r,i)=><tr key={i} className="tr"><td className="td">{r.name||'—'}</td><td className="td">{r.businessName||'—'}</td><td className="td">{r.email||'—'}</td><td className="td">{r.niche||'Other'}</td><td className="td">{r.score||defScore}</td></tr>)}</tbody>
            </table>
            {parsed.length>5&&<div style={{padding:'6px 12px',fontSize:10,color:C.muted,background:C.s2}}>...and {parsed.length-5} more rows</div>}
          </div>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:12,marginBottom:16}}>
            <F label={`Default Score: ${defScore}`}><input type="range" min={1} max={10} value={defScore} onChange={e=>setDefScore(+e.target.value)} style={{width:'100%'}}/></F>
            <F label="Default Status"><select className="select" value={defStatus} onChange={e=>setDefStatus(e.target.value)}>{LEAD_STATUS.map(s=><option key={s}>{s}</option>)}</select></F>
            <F label="Default Source"><select className="select" value={defSource} onChange={e=>setDefSource(e.target.value)}>{LEAD_SOURCES.map(s=><option key={s}>{s}</option>)}</select></F>
          </div>
          {processing?(
            <div><ProgressBar value={progress} label={`Processing...`}/><div className="mono" style={{fontSize:10,color:C.muted,marginTop:6}}>Processed {Math.round(parsed.length*(progress/100))} of {parsed.length}</div></div>
          ):(
            <button className="btn btn-gold" onClick={doImport}>IMPORT {parsed.length} LEADS</button>
          )}
        </div>
      )}
    </Modal>
  );
}

function LeadDrawer({lead,onClose}) {
  const {updateLead,addDeal,toast}=useApp();
  return (
    <Drawer isOpen={!!lead} onClose={onClose} title={`LEAD — ${lead?.name||''}`}>
      {lead&&(
        <>
          <div style={{display:'flex',gap:8,marginBottom:16,flexWrap:'wrap'}}>
            <ScoreBadge score={lead.score}/><StatusBadge status={lead.status}/><NicheBadge niche={lead.niche}/>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10,marginBottom:16}}>
            {[['Business',lead.businessName],['Email',lead.email],['Phone',lead.phone],['Location',`${lead.city}, ${lead.state}`],['Source',lead.source],['Added',fmtDate(lead.dateAdded)],['Last Contact',lead.lastContacted?fmtDate(lead.lastContacted):'Never'],['Website',lead.website||'—']].map(([k,v])=>(
              <div key={k}><div className="label">{k}</div><div style={{fontSize:12,color:C.text2}}>{v}</div></div>
            ))}
          </div>
          {lead.notes&&<div style={{marginBottom:16}}><div className="label">NOTES</div><div style={{fontSize:12,color:C.text2,background:C.s2,padding:10,borderRadius:2,lineHeight:1.5}}>{lead.notes}</div></div>}
          <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
            <button className="btn btn-sm" onClick={()=>{updateLead(lead.id,{status:'Contacted',lastContacted:today()});toast('Marked contacted','success');onClose();}}>MARK CONTACTED</button>
            <button className="btn btn-sm btn-gold" onClick={()=>{addDeal({businessName:lead.businessName,contactName:lead.name,value:2000,stage:'Lead',probability:20,niche:lead.niche,daysInStage:0,lastActivity:today(),expectedClose:'',notes:'',owner:'ZEX'});toast('Added to pipeline','success');onClose();}}>→ PIPELINE</button>
            <button className="btn btn-sm btn-danger" onClick={()=>{updateLead(lead.id,{status:'Lost'});onClose();}}>MARK LOST</button>
          </div>
        </>
      )}
    </Drawer>
  );
}

// ── PIPELINE ──
function PipelineSection() {
  const {pipeline,addDeal,updateDeal,deleteDeal,toast}=useApp();
  const [view,setView]=useState('kanban');
  const [addOpen,setAddOpen]=useState(false);
  const [selDeal,setSelDeal]=useState(null);
  const [confirm,setConfirm]=useState(null);
  const [dragging,setDragging]=useState(null);
  const [dragOver,setDragOver]=useState(null);

  const openDeals=pipeline.filter(d=>!['Won','Lost'].includes(d.stage));
  const totalPV=openDeals.reduce((s,d)=>s+Number(d.value||0),0);
  const weighted=pipeline.reduce((s,d)=>s+(Number(d.value||0)*Number(d.probability||0)/100),0);
  const won=pipeline.filter(d=>d.stage==='Won');
  const winRate=pipeline.length>0?Math.round((won.length/pipeline.length)*100):0;

  return (
    <div style={{padding:24,height:'100%',display:'flex',flexDirection:'column',gap:14,overflow:'hidden'}} className="fade-in">
      <SH title="SALES PIPELINE">
        <button className="btn btn-sm" onClick={()=>setView(v=>v==='kanban'?'table':'kanban')}><Ic n={view==='kanban'?'barChart':'layers'} s={13}/>{view==='kanban'?'TABLE':'KANBAN'}</button>
        <button className="btn btn-gold" onClick={()=>setAddOpen(true)}><Ic n="plus" s={13}/>ADD DEAL</button>
      </SH>
      <div style={{display:'flex',gap:10,flexShrink:0}}>
        {[['PIPELINE VALUE',fmt$(totalPV)],['WEIGHTED',fmt$(Math.round(weighted))],['WON REVENUE',fmt$(won.reduce((s,d)=>s+Number(d.value||0),0))],['WIN RATE',`${winRate}%`],['TOTAL DEALS',pipeline.length]].map(([l,v])=>(
          <div key={l} className="card" style={{padding:'10px 14px',flex:1}}><div className="section-label" style={{fontSize:8,marginBottom:3}}>{l}</div><div className="mono" style={{fontSize:16,color:C.gold,fontWeight:700}}>{v}</div></div>
        ))}
      </div>
      {view==='kanban'?(
        <div style={{overflowX:'auto',flex:1}}>
          <div style={{display:'flex',gap:10,minWidth:'max-content',height:'100%',paddingBottom:8}}>
            {PIPELINE_STAGES.map(stage=>{
              const deals=pipeline.filter(d=>d.stage===stage);
              const sv=deals.reduce((s,d)=>s+Number(d.value||0),0);
              const stageColor=stage==='Won'?C.green:stage==='Lost'?C.red:C.gold;
              return (
                <div key={stage} className={`kanban-col ${dragOver===stage?'drag-over':''}`} style={{borderTopColor:stageColor}}
                  onDragOver={e=>{e.preventDefault();setDragOver(stage);}}
                  onDrop={()=>{if(dragging){updateDeal(dragging.id,{stage,daysInStage:0,lastActivity:today()});toast(`Moved to ${stage}`,'success');}setDragging(null);setDragOver(null);}}
                  onDragLeave={()=>setDragOver(null)}>
                  <div style={{padding:'10px 12px',borderBottom:`1px solid ${C.border}`}}>
                    <div style={{display:'flex',justifyContent:'space-between',marginBottom:2}}>
                      <span className="head" style={{fontSize:9,letterSpacing:'.1em',color:stageColor}}>{stage}</span>
                      <span className="mono" style={{fontSize:9,color:C.muted}}>{deals.length}</span>
                    </div>
                    <div className="mono" style={{fontSize:11,color:C.gold}}>{fmt$(sv)}</div>
                  </div>
                  <div style={{padding:'8px 0',overflowY:'auto',maxHeight:360}}>
                    {deals.map(deal=>(
                      <div key={deal.id} className="deal-card" draggable onDragStart={()=>setDragging(deal)} onClick={()=>setSelDeal(deal)}>
                        <div style={{fontWeight:600,fontSize:12,marginBottom:3}}>{deal.businessName}</div>
                        <div style={{fontSize:10,color:C.muted,marginBottom:8}}>{deal.contactName}</div>
                        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:6}}>
                          <span className="mono" style={{fontSize:13,color:C.gold,fontWeight:700}}>{fmt$(deal.value)}</span>
                          <NicheBadge niche={deal.niche}/>
                        </div>
                        <div style={{display:'flex',justifyContent:'space-between',fontSize:10,color:C.muted,marginBottom:4}}>
                          <span>{deal.daysInStage}d in stage</span>
                          <span className="mono" style={{color:C.blue}}>{deal.probability}%</span>
                        </div>
                        <ProgressBar value={deal.probability} height={2} color={deal.probability>=60?C.green:deal.probability>=30?C.amber:C.red}/>
                      </div>
                    ))}
                    {deals.length===0&&<div style={{padding:'16px 12px',textAlign:'center',fontSize:10,color:C.muted}}>No deals</div>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ):(
        <div style={{flex:1,overflowY:'auto'}}>
          <VirtualTable height={440}
            columns={[
              {key:'businessName',label:'BUSINESS',w:160},{key:'contactName',label:'CONTACT',w:130},
              {key:'niche',label:'NICHE',w:110,render:r=><NicheBadge niche={r.niche}/>},
              {key:'value',label:'VALUE',w:100,render:r=><span className="mono" style={{color:C.gold}}>{fmt$(r.value)}</span>},
              {key:'stage',label:'STAGE',w:120,render:r=><StatusBadge status={r.stage}/>},
              {key:'probability',label:'PROB',w:70,render:r=><span className="mono">{r.probability}%</span>},
              {key:'expectedClose',label:'CLOSE',w:100,render:r=><span className="mono" style={{fontSize:10}}>{fmtShort(r.expectedClose)}</span>},
              {key:'daysInStage',label:'DAYS',w:60,render:r=><span className="mono">{r.daysInStage}</span>},
            ]}
            data={pipeline} onRowClick={setSelDeal}
            actions={r=><button className="btn btn-sm btn-danger" style={{padding:'3px 6px'}} onClick={()=>setConfirm(r.id)}><Ic n="trash" s={12}/></button>}
          />
        </div>
      )}
      <DealFormModal isOpen={addOpen} onClose={()=>setAddOpen(false)} deal={null}/>
      {selDeal&&<DealDetailModal deal={selDeal} onClose={()=>setSelDeal(null)}/>}
      {confirm&&<Confirm msg="Delete this deal?" onYes={()=>{deleteDeal(confirm);setConfirm(null);}} onNo={()=>setConfirm(null)}/>}
    </div>
  );
}

function DealFormModal({isOpen,onClose,deal}) {
  const {addDeal,updateDeal}=useApp();
  const blank={businessName:'',contactName:'',value:'',stage:'Lead',probability:20,niche:'Dental',expectedClose:'',notes:'',owner:'ZEX'};
  const [form,setForm]=useState(deal||blank);
  useEffect(()=>{setForm(deal||blank);},[isOpen]);
  const f=k=>e=>setForm(p=>({...p,[k]:e.target.value}));
  const save=()=>{deal?updateDeal(deal.id,{...form,lastActivity:today()}):addDeal({...form,daysInStage:0,lastActivity:today()});onClose();};
  return (
    <Modal title={deal?'EDIT DEAL':'ADD DEAL'} isOpen={isOpen} onClose={onClose} onConfirm={save} confirmLabel="SAVE DEAL">
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
        <F label="Business Name"><input className="input" value={form.businessName} onChange={f('businessName')}/></F>
        <F label="Contact Name"><input className="input" value={form.contactName} onChange={f('contactName')}/></F>
        <F label="Deal Value ($)"><input className="input" type="number" value={form.value} onChange={f('value')}/></F>
        <F label="Niche"><select className="select" value={form.niche} onChange={f('niche')}>{NICHES.map(n=><option key={n}>{n}</option>)}</select></F>
        <F label="Stage"><select className="select" value={form.stage} onChange={f('stage')}>{PIPELINE_STAGES.map(s=><option key={s}>{s}</option>)}</select></F>
        <F label={`Probability: ${form.probability}%`}><input type="range" min={0} max={100} value={form.probability} onChange={f('probability')} style={{width:'100%'}}/></F>
        <F label="Expected Close"><input className="input" type="date" value={form.expectedClose} onChange={f('expectedClose')}/></F>
        <F label="Owner"><input className="input" value={form.owner} onChange={f('owner')}/></F>
      </div>
      <F label="Notes" style={{marginTop:12}}><textarea className="textarea" rows={2} value={form.notes} onChange={f('notes')}/></F>
    </Modal>
  );
}

function DealDetailModal({deal,onClose}) {
  const {updateDeal}=useApp();
  const [editing,setEditing]=useState(false);
  const [form,setForm]=useState({...deal});
  const f=k=>e=>setForm(p=>({...p,[k]:e.target.value}));
  const save=()=>{updateDeal(deal.id,form);setEditing(false);};
  return (
    <Modal title={`DEAL — ${deal.businessName}`} isOpen={true} onClose={onClose} size="lg">
      <div style={{display:'flex',gap:8,marginBottom:16,alignItems:'center'}}>
        <StatusBadge status={deal.stage}/><NicheBadge niche={deal.niche}/>
        <span className="mono" style={{fontSize:16,color:C.gold,marginLeft:'auto',fontWeight:700}}>{fmt$(deal.value)}</span>
        <button className="btn btn-sm" onClick={()=>setEditing(!editing)}><Ic n="edit" s={12}/>{editing?'CANCEL':'EDIT'}</button>
        {editing&&<button className="btn btn-sm btn-gold" onClick={save}>SAVE</button>}
      </div>
      {editing?(
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
          <F label="Value"><input className="input" type="number" value={form.value} onChange={f('value')}/></F>
          <F label="Stage"><select className="select" value={form.stage} onChange={f('stage')}>{PIPELINE_STAGES.map(s=><option key={s}>{s}</option>)}</select></F>
          <F label={`Probability: ${form.probability}%`}><input type="range" min={0} max={100} value={form.probability} onChange={f('probability')} style={{width:'100%'}}/></F>
          <F label="Close Date"><input className="input" type="date" value={form.expectedClose} onChange={f('expectedClose')}/></F>
          <F label="Notes" style={{gridColumn:'1/-1'}}><textarea className="textarea" rows={2} value={form.notes} onChange={f('notes')}/></F>
        </div>
      ):(
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
          {[['Contact',deal.contactName],['Stage',deal.stage],['Probability',`${deal.probability}%`],['Days in Stage',deal.daysInStage],['Close Date',fmtDate(deal.expectedClose)],['Last Activity',fmtShort(deal.lastActivity)],['Owner',deal.owner]].map(([k,v])=>(
            <div key={k}><div className="label">{k}</div><div style={{fontSize:13}}>{v||'—'}</div></div>
          ))}
          {deal.notes&&<div style={{gridColumn:'1/-1'}}><div className="label">NOTES</div><div style={{fontSize:12,color:C.text2,background:C.s2,padding:10,borderRadius:2}}>{deal.notes}</div></div>}
        </div>
      )}
      <ProgressBar value={form.probability} label="Close Probability" style={{marginTop:16}}/>
      <div style={{display:'flex',gap:8,marginTop:16}}>
        {['Won','Lost'].map(s=><button key={s} className={`btn btn-sm ${s==='Won'?'btn-gold':'btn-danger'}`} onClick={()=>{updateDeal(deal.id,{stage:s,lastActivity:today()});onClose();}}>{s==='Won'?'MARK WON':'MARK LOST'}</button>)}
      </div>
    </Modal>
  );
}
// ══════════════════════════════════════════════════════════
// D: CLIENTS + REVENUE + META ADS + CAMPAIGNS
// ══════════════════════════════════════════════════════════

// ── CLIENTS ──
function ClientsSection() {
  const {clients,addClient,updateClient,deleteClient,transactions,churnRisk}=useApp();
  const [tab,setTab]=useState('All');
  const [selClient,setSelClient]=useState(null);
  const [addOpen,setAddOpen]=useState(false);
  const [confirm,setConfirm]=useState(null);
  const filtered=clients.filter(c=>tab==='All'?true:c.status===tab);
  const totalMRR=clients.filter(c=>c.status==='Active').reduce((s,c)=>s+Number(c.mrr||0),0);
  const active=clients.filter(c=>c.status==='Active').length;
  const avg=active>0?Math.round(totalMRR/active):0;
  const atRisk=clients.filter(c=>c.healthScore<5||churnRisk(c)==='HIGH').length;
  return (
    <div style={{padding:24,overflowY:'auto',height:'100%'}} className="fade-in">
      <SH title="CLIENT MANAGEMENT CENTER">
        <button className="btn btn-gold" onClick={()=>setAddOpen(true)}><Ic n="plus" s={13}/>ADD CLIENT</button>
      </SH>
      <div style={{display:'flex',gap:12,marginBottom:20}}>
        <StatCard label="ACTIVE CLIENTS" value={active} sub="Currently retained"/>
        <StatCard label="TOTAL MRR" value={fmt$(totalMRR)} sub="All active clients" trend="up" trendValue={14}/>
        <StatCard label="AVG MRR/CLIENT" value={fmt$(avg)} sub="Per active client"/>
        <StatCard label="CHURN RISK" value={atRisk} sub="Flagged clients" trend={atRisk>0?'down':'up'} trendValue={atRisk}/>
      </div>
      <Tabs tabs={[['All','ALL'],['Active','ACTIVE'],['At Risk','AT RISK'],['Paused','PAUSED'],['Churned','CHURNED']]} active={tab} onChange={setTab}/>
      {filtered.length===0?(
        <div className="empty-state"><Ic n="briefcase" s={40} c={C.muted}/><div style={{fontSize:14,color:C.muted}}>No clients in this category</div><button className="btn btn-gold" style={{marginTop:16}} onClick={()=>setAddOpen(true)}>ADD FIRST CLIENT</button></div>
      ):(
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(330px,1fr))',gap:14}}>
          {filtered.map(c=>{
            const risk=churnRisk(c);
            return (
              <div key={c.id} className="client-card card-gold" style={{borderTopColor:c.status==='Active'?C.gold:c.status==='Churned'?C.red:C.muted}} onClick={()=>setSelClient(c)}>
                {risk==='HIGH'&&<div style={{background:`${C.red}18`,border:`1px solid ${C.red}40`,borderRadius:2,padding:'4px 8px',fontSize:9,color:C.red,marginBottom:10,fontFamily:'JetBrains Mono'}}>CHURN RISK: HIGH — ACTION REQUIRED</div>}
                {risk==='MEDIUM'&&<div style={{background:`${C.amber}18`,border:`1px solid ${C.amber}40`,borderRadius:2,padding:'4px 8px',fontSize:9,color:C.amber,marginBottom:10,fontFamily:'JetBrains Mono'}}>CHURN RISK: MEDIUM — MONITOR CLOSELY</div>}
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:10}}>
                  <div><div style={{fontWeight:700,fontSize:15,marginBottom:4}}>{c.name}</div><NicheBadge niche={c.niche}/></div>
                  <div style={{textAlign:'right'}}>
                    <div className="mono" style={{fontSize:20,color:C.gold,fontWeight:700}}>{fmt$(c.mrr)}<span style={{fontSize:10,color:C.muted}}>/mo</span></div>
                    <StatusBadge status={c.status} small/>
                  </div>
                </div>
                <div style={{display:'flex',justifyContent:'space-between',fontSize:11,color:C.muted,marginBottom:10}}>
                  <span>Since {fmtShort(c.startDate)}</span><span>{Math.floor(daysSince(c.startDate)/30)}mo active</span>
                </div>
                <div style={{display:'flex',gap:4,flexWrap:'wrap',marginBottom:10}}>{(c.services||[]).map(s=><span key={s} className="badge" style={{background:`${C.blue}20`,color:C.blue,fontSize:9}}>{s}</span>)}</div>
                <div style={{marginBottom:10}}>
                  <div style={{display:'flex',justifyContent:'space-between',fontSize:10,color:C.muted,marginBottom:4}}><span>HEALTH</span><span className="mono">{c.healthScore}/10</span></div>
                  <ProgressBar value={c.healthScore} max={10} color={c.healthScore>=7?C.green:c.healthScore>=5?C.amber:C.red}/>
                </div>
                <div style={{display:'flex',gap:6}} onClick={e=>e.stopPropagation()}>
                  <button className="btn btn-sm btn-danger" style={{padding:'3px 8px'}} onClick={()=>setConfirm(c.id)}><Ic n="trash" s={11}/>DELETE</button>
                </div>
              </div>
            );
          })}
        </div>
      )}
      <ClientFormModal isOpen={addOpen} onClose={()=>setAddOpen(false)} client={null}/>
      {selClient&&<ClientDetailModal client={selClient} onClose={()=>setSelClient(null)}/>}
      {confirm&&<Confirm msg="Delete this client?" onYes={()=>{deleteClient(confirm);setConfirm(null);}} onNo={()=>setConfirm(null)}/>}
    </div>
  );
}

function ClientFormModal({isOpen,onClose,client}) {
  const {addClient,updateClient}=useApp();
  const blank={name:'',contact:'',email:'',phone:'',niche:'Dental',mrr:'',status:'Active',startDate:today(),services:[],healthScore:7,website:'',notes:'',missedCallsRecovered:0,appointmentsBooked:0,reviewsGenerated:0,leadFollowups:0,hoursSaved:0};
  const [form,setForm]=useState(client||blank);
  useEffect(()=>{setForm(client||blank);},[isOpen]);
  const f=k=>e=>setForm(p=>({...p,[k]:e.target.value}));
  const save=()=>{client?updateClient(client.id,form):addClient(form);onClose();};
  return (
    <Modal title={client?'EDIT CLIENT':'ADD CLIENT'} isOpen={isOpen} onClose={onClose} onConfirm={save} confirmLabel="SAVE CLIENT">
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
        <F label="Business Name"><input className="input" value={form.name} onChange={f('name')}/></F>
        <F label="Contact Name"><input className="input" value={form.contact} onChange={f('contact')}/></F>
        <F label="Email"><input className="input" value={form.email} onChange={f('email')}/></F>
        <F label="Phone"><input className="input" value={form.phone} onChange={f('phone')}/></F>
        <F label="Niche"><select className="select" value={form.niche} onChange={f('niche')}>{NICHES.map(n=><option key={n}>{n}</option>)}</select></F>
        <F label="MRR ($)"><input className="input" type="number" value={form.mrr} onChange={f('mrr')}/></F>
        <F label="Status"><select className="select" value={form.status} onChange={f('status')}>{['Active','At Risk','Paused','Churned'].map(s=><option key={s}>{s}</option>)}</select></F>
        <F label="Start Date"><input className="input" type="date" value={form.startDate} onChange={f('startDate')}/></F>
        <F label={`Health Score: ${form.healthScore}/10`}><input type="range" min={0} max={10} step={0.5} value={form.healthScore} onChange={f('healthScore')} style={{width:'100%'}}/></F>
        <F label="Website"><input className="input" value={form.website} onChange={f('website')}/></F>
      </div>
      <F label="Notes" style={{marginTop:12}}><textarea className="textarea" rows={2} value={form.notes} onChange={f('notes')}/></F>
    </Modal>
  );
}

function ClientDetailModal({client,onClose}) {
  const {updateClient,transactions,toast,churnRisk}=useApp();
  const [editing,setEditing]=useState(false);
  const [form,setForm]=useState({...client});
  const f=k=>e=>setForm(p=>({...p,[k]:e.target.value}));
  const save=()=>{updateClient(client.id,form);setEditing(false);toast('Client updated','success');};
  const txns=transactions.filter(t=>t.clientId===client.id);
  const risk=churnRisk(client);
  return (
    <Modal title={`CLIENT — ${client.name}`} isOpen={true} onClose={onClose} size="xl">
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:24}}>
        <div>
          <div style={{display:'flex',gap:8,marginBottom:14,alignItems:'center',flexWrap:'wrap'}}>
            <StatusBadge status={client.status}/><NicheBadge niche={client.niche}/>
            <span className={`badge ${risk==='HIGH'?'churn-high':risk==='MEDIUM'?'churn-med':'churn-low'}`}>CHURN: {risk}</span>
            <button className="btn btn-sm" style={{marginLeft:'auto'}} onClick={()=>setEditing(!editing)}><Ic n="edit" s={12}/>{editing?'CANCEL':'EDIT'}</button>
            {editing&&<button className="btn btn-sm btn-gold" onClick={save}>SAVE</button>}
          </div>
          {editing?(
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10}}>
              <F label="Business Name"><input className="input" value={form.name} onChange={f('name')}/></F>
              <F label="Contact"><input className="input" value={form.contact} onChange={f('contact')}/></F>
              <F label="MRR ($)"><input className="input" type="number" value={form.mrr} onChange={f('mrr')}/></F>
              <F label="Status"><select className="select" value={form.status} onChange={f('status')}>{['Active','At Risk','Paused','Churned'].map(s=><option key={s}>{s}</option>)}</select></F>
              <F label={`Health: ${form.healthScore}/10`} style={{gridColumn:'1/-1'}}><input type="range" min={0} max={10} step={0.5} value={form.healthScore} onChange={f('healthScore')} style={{width:'100%'}}/></F>
              <F label="Notes" style={{gridColumn:'1/-1'}}><textarea className="textarea" rows={2} value={form.notes} onChange={f('notes')}/></F>
            </div>
          ):(
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
              {[['Contact',client.contact],['Email',client.email],['Phone',client.phone],['Website',client.website],['MRR',fmt$(client.mrr)],['Start Date',fmtDate(client.startDate)]].map(([k,v])=>(
                <div key={k}><div className="label">{k}</div><div style={{fontSize:13}}>{v||'—'}</div></div>
              ))}
            </div>
          )}
          <div style={{height:1,background:C.border,margin:'14px 0'}}/>
          <div className="label" style={{marginBottom:8}}>SERVICES</div>
          <div style={{display:'flex',gap:4,flexWrap:'wrap'}}>
            {SERVICE_TYPES.map(s=>{
              const active=(client.services||[]).includes(s);
              return <button key={s} className={`btn btn-sm ${active?'btn-gold':''}`} onClick={()=>{const sv=active?(client.services||[]).filter(x=>x!==s):[...(client.services||[]),s];updateClient(client.id,{services:sv});}}>{s}</button>;
            })}
          </div>
        </div>
        <div>
          <div className="label" style={{marginBottom:6}}>HEALTH SCORE</div>
          <ProgressBar value={client.healthScore} max={10} color={client.healthScore>=7?C.green:client.healthScore>=5?C.amber:C.red}/>
          <div className="mono" style={{fontSize:28,color:client.healthScore>=7?C.green:client.healthScore>=5?C.amber:C.red,marginTop:8,fontWeight:700}}>{client.healthScore}/10</div>
          <div style={{height:1,background:C.border,margin:'14px 0'}}/>
          <div className="label" style={{marginBottom:10}}>MONTHLY WINS</div>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:8,marginBottom:16}}>
            {[['Missed Calls Recovered',client.missedCallsRecovered,'arrowUp',C.green],['Appointments Booked',client.appointmentsBooked,'calendar',C.blue],['Reviews Generated',client.reviewsGenerated,'star',C.gold],['Hours Saved',client.hoursSaved,'clock',C.purple]].map(([k,v,ic,col])=>(
              <div key={k} className="card" style={{padding:10}}>
                <div style={{display:'flex',gap:6,alignItems:'center',marginBottom:3}}><Ic n={ic} s={12} c={col}/><div style={{fontSize:9,color:C.muted,fontFamily:'JetBrains Mono',textTransform:'uppercase'}}>{k}</div></div>
                <div className="mono" style={{fontSize:18,color:col,fontWeight:700}}>{v||0}</div>
              </div>
            ))}
          </div>
          <div className="label" style={{marginBottom:8}}>BILLING HISTORY</div>
          {txns.length===0?<div style={{fontSize:11,color:C.muted}}>No transactions recorded</div>:(
            txns.map(t=>(
              <div key={t.id} className="tr" style={{padding:'7px 0',display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                <div><div style={{fontSize:12}}>{t.type}</div><div style={{fontSize:10,color:C.muted}}>{fmtDate(t.date)} · {t.invoiceNum}</div></div>
                <div style={{textAlign:'right'}}><div className="mono" style={{color:C.gold}}>{fmt$(t.amount)}</div><StatusBadge status={t.status} small/></div>
              </div>
            ))
          )}
        </div>
      </div>
    </Modal>
  );
}

// ── REVENUE ──
function RevenueSection() {
  const {transactions,expenses,clients,mrr,addTransaction,updateTransaction,addExpense,updateExpense,deleteTransaction,deleteExpense,recurringInvoices,addRecurring,updateRecurring,deleteRecurring,revenueTarget,updateRevenueTarget,toast}=useApp();
  const [tab,setTab]=useState('overview');
  const [addTxn,setAddTxn]=useState(false);
  const [editTxn,setEditTxn]=useState(null);
  const [addExp,setAddExp]=useState(false);
  const [editExp,setEditExp]=useState(null);
  const [editRec,setEditRec]=useState(null);
  const [addRec,setAddRec]=useState(false);
  const [confirm,setConfirm]=useState(null);
  const now=new Date();
  const thisMo=d=>{const dd=new Date(d);return dd.getMonth()===now.getMonth()&&dd.getFullYear()===now.getFullYear();};
  const revMTD=transactions.filter(t=>t.status==='PAID'&&thisMo(t.date)).reduce((s,t)=>s+Number(t.amount||0),0);
  const expMTD=expenses.filter(e=>thisMo(e.date)).reduce((s,e)=>s+Number(e.amount||0),0);
  const net=revMTD-expMTD;
  const margin=revMTD>0?Math.round((net/revMTD)*100):0;
  const arr=mrr*12;
  const revByType=transactions.reduce((acc,t)=>{acc[t.type]=(acc[t.type]||0)+Number(t.amount||0);return acc;},{});
  const COLORS=[C.gold,C.blue,C.green,C.purple,C.amber];
  return (
    <div style={{padding:24,overflowY:'auto',height:'100%'}} className="fade-in">
      <SH title="FINANCIAL INTELLIGENCE CENTER"/>
      <Tabs tabs={[['overview','OVERVIEW'],['transactions','TRANSACTIONS'],['expenses','EXPENSES'],['recurring','RECURRING'],['projections','PROJECTIONS']]} active={tab} onChange={setTab}/>
      <div style={{display:'flex',gap:10,marginBottom:20}}>
        {[['GROSS REV MTD',fmt$(revMTD),C.gold],['NET PROFIT MTD',fmt$(net),net>=0?C.green:C.red],['MRR',fmt$(mrr),C.gold],['ARR',fmt$(arr),C.gold],['EXPENSES MTD',fmt$(expMTD),C.red],['NET MARGIN',`${margin}%`,margin>=0?C.green:C.red]].map(([l,v,c])=>(
          <div key={l} className="card card-gold" style={{padding:'10px 14px',flex:1}}><div className="section-label" style={{fontSize:8,marginBottom:4}}>{l}</div><div className="mono" style={{fontSize:16,color:c,fontWeight:700}}>{v}</div></div>
        ))}
      </div>
      {tab==='overview'&&(
        <>
          {/* Revenue Target editor */}
          <div className="card" style={{padding:16,marginBottom:16}}>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:10}}>
              <div className="section-label">REVENUE TARGET TRACKER</div>
              <div style={{display:'flex',gap:8,alignItems:'center'}}>
                <span style={{fontSize:11,color:C.muted}}>Goal:</span>
                <input className="input" type="number" value={revenueTarget.target} onChange={e=>updateRevenueTarget({target:+e.target.value})} style={{width:100}}/>
                <input className="input" value={revenueTarget.label} onChange={e=>updateRevenueTarget({label:e.target.value})} style={{width:140}} placeholder="Label"/>
                <input className="input" type="date" value={revenueTarget.deadline} onChange={e=>updateRevenueTarget({deadline:e.target.value})} style={{width:140}}/>
              </div>
            </div>
            <ProgressBar value={mrr} max={revenueTarget.target} color={C.gold} height={8}/>
            <div style={{display:'flex',justifyContent:'space-between',fontSize:11,marginTop:6}}>
              <span style={{color:C.muted}}>Current: <span className="mono" style={{color:C.gold}}>{fmt$(mrr)}</span></span>
              <span style={{color:C.muted}}>Remaining: <span className="mono" style={{color:C.text2}}>{fmt$(Math.max(0,revenueTarget.target-mrr))}</span></span>
              <span style={{color:C.muted}}>Target: <span className="mono" style={{color:C.gold}}>{fmt$(revenueTarget.target)}</span></span>
            </div>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:16}}>
            <div className="card" style={{padding:16}}>
              <div className="section-label" style={{marginBottom:12}}>REVENUE BY TYPE</div>
              {Object.keys(revByType).length>0?(
                <ResponsiveContainer width="100%" height={200}><BarChart data={Object.entries(revByType).map(([name,value])=>({name,value}))} layout="vertical"><XAxis type="number" tick={{fill:C.muted,fontSize:10,fontFamily:'JetBrains Mono'}} axisLine={false} tickLine={false} tickFormatter={v=>`$${v/1000}k`}/><YAxis type="category" dataKey="name" width={140} tick={{fill:C.text2,fontSize:10}} axisLine={false} tickLine={false}/><Tooltip contentStyle={{background:C.s2,border:`1px solid ${C.border}`,fontSize:11}}/><Bar dataKey="value" fill={C.gold} radius={[0,2,2,0]}/></BarChart></ResponsiveContainer>
              ):<div className="empty-state" style={{height:200}}><div style={{fontSize:11,color:C.muted}}>No revenue data</div></div>}
            </div>
            <div className="card" style={{padding:16}}>
              <div className="section-label" style={{marginBottom:12}}>EXPENSE BREAKDOWN</div>
              {expenses.length>0?(
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie data={Object.entries(expenses.reduce((acc,e)=>{acc[e.category]=(acc[e.category]||0)+Number(e.amount||0);return acc;},{})).map(([name,value])=>({name,value}))} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={2} dataKey="value">
                      {expenses.map((_,i)=><Cell key={i} fill={COLORS[i%COLORS.length]}/>)}
                    </Pie>
                    <Tooltip contentStyle={{background:C.s2,border:`1px solid ${C.border}`,fontSize:11}} formatter={v=>[fmt$(v)]}/>
                    <Legend iconType="circle" iconSize={7} wrapperStyle={{fontSize:10,fontFamily:'JetBrains Mono'}}/>
                  </PieChart>
                </ResponsiveContainer>
              ):<div className="empty-state" style={{height:200}}><div style={{fontSize:11,color:C.muted}}>No expense data</div></div>}
            </div>
          </div>
        </>
      )}
      {tab==='transactions'&&(
        <div>
          <div style={{display:'flex',justifyContent:'flex-end',gap:8,marginBottom:12}}>
            <button className="btn" onClick={()=>exportCSV(transactions,'transactions.csv',[{label:'Date',key:'date'},{label:'Client',key:'clientName'},{label:'Type',key:'type'},{label:'Amount',key:'amount'},{label:'Status',key:'status'},{label:'Invoice',key:'invoiceNum'}])}><Ic n="download" s={13}/>EXPORT</button>
            <button className="btn btn-gold" onClick={()=>setAddTxn(true)}><Ic n="plus" s={13}/>LOG TRANSACTION</button>
          </div>
          <VirtualTable height={440} columns={[
            {key:'date',label:'DATE',w:90,render:r=><span className="mono" style={{fontSize:10}}>{fmtShort(r.date)}</span>},
            {key:'clientName',label:'CLIENT',w:160},{key:'type',label:'TYPE',w:140,render:r=><span style={{fontSize:11}}>{r.type}</span>},
            {key:'amount',label:'AMOUNT',w:100,render:r=><span className="mono" style={{color:C.gold}}>{fmt$(r.amount)}</span>},
            {key:'status',label:'STATUS',w:110,render:r=><StatusBadge status={r.status}/>},
            {key:'invoiceNum',label:'INVOICE',w:90,render:r=><span className="mono" style={{fontSize:10,color:C.muted}}>{r.invoiceNum}</span>},
          ]} data={transactions} actions={r=>(
            <div style={{display:'flex',gap:4}}>
              <button className="btn btn-sm" style={{padding:'2px 5px'}} onClick={()=>setEditTxn(r)}><Ic n="edit" s={11}/></button>
              <button className="btn btn-sm btn-danger" style={{padding:'2px 5px'}} onClick={()=>setConfirm({t:'txn',id:r.id})}><Ic n="trash" s={12}/></button>
            </div>
          )}/>
        </div>
      )}
      {tab==='expenses'&&(
        <div>
          <div style={{display:'flex',justifyContent:'flex-end',gap:8,marginBottom:12}}>
            <button className="btn btn-gold" onClick={()=>setAddExp(true)}><Ic n="plus" s={13}/>ADD EXPENSE</button>
          </div>
          <div style={{display:'flex',gap:10,marginBottom:14}}>
            {[['MONTHLY TOOLS',expenses.filter(e=>e.billingCycle==='monthly').reduce((s,e)=>s+Number(e.amount||0),0),C.amber],['ADVERTISING',expenses.filter(e=>e.category==='Advertising').reduce((s,e)=>s+Number(e.amount||0),0),C.purple],['TOTAL TRACKED',expenses.reduce((s,e)=>s+Number(e.amount||0),0),C.red]].map(([l,v,c])=>(
              <div key={l} className="card" style={{padding:'10px 14px',flex:1}}><div className="section-label" style={{fontSize:8,marginBottom:3}}>{l}</div><div className="mono" style={{fontSize:16,color:c,fontWeight:700}}>{fmt$(v)}</div></div>
            ))}
          </div>
          <VirtualTable height={380} columns={[
            {key:'date',label:'DATE',w:90,render:r=><span className="mono" style={{fontSize:10}}>{fmtShort(r.date)}</span>},
            {key:'category',label:'CATEGORY',w:150},{key:'vendor',label:'VENDOR',w:150},
            {key:'amount',label:'AMOUNT',w:100,render:r=><span className="mono" style={{color:C.red}}>{fmt$(r.amount)}</span>},
            {key:'billingCycle',label:'CYCLE',w:90,render:r=><span style={{fontSize:10,color:C.muted,fontFamily:'JetBrains Mono'}}>{r.billingCycle}</span>},
          ]} data={expenses} actions={r=>(
            <div style={{display:'flex',gap:4}}>
              <button className="btn btn-sm" style={{padding:'2px 5px'}} onClick={()=>setEditExp(r)}><Ic n="edit" s={11}/></button>
              <button className="btn btn-sm btn-danger" style={{padding:'2px 5px'}} onClick={()=>setConfirm({t:'exp',id:r.id})}><Ic n="trash" s={12}/></button>
            </div>
          )}/>
        </div>
      )}
      {tab==='recurring'&&(
        <div>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:16}}>
            <div>
              <div style={{fontSize:12,color:C.text2,marginBottom:4}}>Recurring invoices auto-track monthly billing.</div>
              <div style={{fontSize:11,color:C.gold,fontFamily:'JetBrains Mono'}}>TOTAL RECURRING: {fmt$(recurringInvoices.reduce((s,r)=>s+Number(r.amount||0),0))}/mo</div>
            </div>
            <button className="btn btn-gold" onClick={()=>setAddRec(true)}><Ic n="plus" s={13}/>ADD RECURRING</button>
          </div>
          {recurringInvoices.length===0?(<div className="empty-state"><Ic n="repeat" s={40} c={C.muted}/><div style={{fontSize:14,color:C.muted}}>No recurring invoices</div></div>):(
            recurringInvoices.map(r=>(
              <div key={r.id} className="card" style={{padding:16,marginBottom:10}}>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                  <div>
                    <div style={{fontWeight:600,fontSize:14,marginBottom:4}}>{r.clientName}</div>
                    <div style={{fontSize:11,color:C.muted}}>Bills on day {r.dayOfMonth} · Next: {fmtDate(r.nextDue)}</div>
                  </div>
                  <div style={{display:'flex',gap:8,alignItems:'center'}}>
                    <div style={{textAlign:'right'}}><div className="mono" style={{fontSize:20,color:C.gold,fontWeight:700}}>{fmt$(r.amount)}<span style={{fontSize:10,color:C.muted}}>/mo</span></div><StatusBadge status={r.status} small/></div>
                    <div style={{display:'flex',gap:4}}>
                      <button className="btn btn-sm btn-gold" onClick={()=>{toast('Use Add Transaction to log this payment','info');}}>GENERATE</button>
                      <button className="btn btn-sm" onClick={()=>setEditRec(r)}><Ic n="edit" s={12}/></button>
                      <button className="btn btn-sm btn-danger" onClick={()=>setConfirm({t:'rec',id:r.id})}><Ic n="trash" s={12}/></button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
      {tab==='projections'&&(
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:16}}>
          <div className="card" style={{padding:20}}>
            <div className="section-label" style={{marginBottom:16}}>MRR PROJECTIONS (10% MOM GROWTH)</div>
            {[['Current MRR',fmt$(mrr)],['In 3 months',fmt$(Math.round(mrr*Math.pow(1.1,3)))],['In 6 months',fmt$(Math.round(mrr*Math.pow(1.1,6)))],['In 12 months',fmt$(Math.round(mrr*Math.pow(1.1,12)))],['ARR (current)',fmt$(arr)]].map(([k,v])=>(
              <div key={k} className="tr" style={{padding:'10px 0',display:'flex',justifyContent:'space-between'}}><span style={{fontSize:12,color:C.text2}}>{k}</span><span className="mono" style={{fontSize:14,color:C.gold,fontWeight:700}}>{v}</span></div>
            ))}
          </div>
          <div className="card" style={{padding:20}}>
            <div className="section-label" style={{marginBottom:16}}>BREAK-EVEN ANALYSIS</div>
            {[['Monthly Expenses',fmt$(expMTD),C.red],['Monthly Revenue',fmt$(revMTD),C.gold],['Net Profit',fmt$(net),net>=0?C.green:C.red],['Profit Margin',`${margin}%`,margin>=0?C.green:C.red],['Rev/Exp Ratio',expMTD>0?(revMTD/expMTD).toFixed(2)+'x':'—',C.blue]].map(([k,v,c])=>(
              <div key={k} className="tr" style={{padding:'10px 0',display:'flex',justifyContent:'space-between'}}><span style={{fontSize:12,color:C.text2}}>{k}</span><span className="mono" style={{fontSize:14,color:c,fontWeight:700}}>{v}</span></div>
            ))}
          </div>
        </div>
      )}
      {addTxn&&<AddTxnModal onClose={()=>setAddTxn(false)}/>}
      {editTxn&&<EditTxnModal txn={editTxn} onClose={()=>setEditTxn(null)}/>}
      {addExp&&<AddExpModal onClose={()=>setAddExp(false)}/>}
      {editExp&&<EditExpModal exp={editExp} onClose={()=>setEditExp(null)}/>}
      {addRec&&<AddRecModal onClose={()=>setAddRec(false)}/>}
      {editRec&&<EditRecModal rec={editRec} onClose={()=>setEditRec(null)}/>}
      {confirm&&<Confirm msg={`Delete this ${confirm.t==='txn'?'transaction':confirm.t==='exp'?'expense':'recurring invoice'}?`} onYes={()=>{if(confirm.t==='txn')deleteTransaction(confirm.id);else if(confirm.t==='exp')deleteExpense(confirm.id);else deleteRecurring(confirm.id);setConfirm(null);}} onNo={()=>setConfirm(null)}/>}
    </div>
  );
}

function AddTxnModal({onClose}) {
  const {addTransaction,clients}=useApp();
  const [f,setF]=useState({clientId:'',clientName:'',type:'Monthly Retainer',amount:'',date:today(),status:'PAID',invoiceNum:`INV-${Date.now().toString().slice(-4)}`,paymentMethod:'Payoneer',notes:''});
  const ff=k=>e=>setF(p=>({...p,[k]:e.target.value}));
  return (
    <Modal title="LOG TRANSACTION" isOpen={true} onClose={onClose} onConfirm={()=>{addTransaction(f);onClose();}} confirmLabel="LOG TRANSACTION">
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
        <F label="Client"><select className="select" value={f.clientId} onChange={e=>{const c=clients.find(c=>c.id===e.target.value);setF(p=>({...p,clientId:e.target.value,clientName:c?.name||''}));}}><option value="">Select...</option>{clients.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select></F>
        <F label="Type"><select className="select" value={f.type} onChange={ff('type')}>{['Monthly Retainer','Setup Fee','Add-on','GHL Resell','Performance Fee'].map(t=><option key={t}>{t}</option>)}</select></F>
        <F label="Amount ($)"><input className="input" type="number" value={f.amount} onChange={ff('amount')}/></F>
        <F label="Date"><input className="input" type="date" value={f.date} onChange={ff('date')}/></F>
        <F label="Status"><select className="select" value={f.status} onChange={ff('status')}>{['PAID','PENDING','OVERDUE','REFUNDED'].map(s=><option key={s}>{s}</option>)}</select></F>
        <F label="Invoice #"><input className="input" value={f.invoiceNum} onChange={ff('invoiceNum')}/></F>
        <F label="Payment Method"><input className="input" value={f.paymentMethod} onChange={ff('paymentMethod')}/></F>
        <F label="Notes"><input className="input" value={f.notes} onChange={ff('notes')}/></F>
      </div>
    </Modal>
  );
}

function AddExpModal({onClose}) {
  const {addExpense}=useApp();
  const [f,setF]=useState({category:'Tools & Software',vendor:'',amount:'',date:today(),billingCycle:'monthly',notes:''});
  const ff=k=>e=>setF(p=>({...p,[k]:e.target.value}));
  return (
    <Modal title="ADD EXPENSE" isOpen={true} onClose={onClose} onConfirm={()=>{addExpense(f);onClose();}} confirmLabel="ADD EXPENSE">
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
        <F label="Category"><select className="select" value={f.category} onChange={ff('category')}>{['Tools & Software','Advertising','Freelancers','Legal/Accounting','Miscellaneous'].map(c=><option key={c}>{c}</option>)}</select></F>
        <F label="Vendor / Tool"><input className="input" value={f.vendor} onChange={ff('vendor')} placeholder="GoHighLevel..."/></F>
        <F label="Amount ($)"><input className="input" type="number" value={f.amount} onChange={ff('amount')}/></F>
        <F label="Date"><input className="input" type="date" value={f.date} onChange={ff('date')}/></F>
        <F label="Cycle"><select className="select" value={f.billingCycle} onChange={ff('billingCycle')}><option>monthly</option><option>annual</option><option>one-time</option></select></F>
        <F label="Notes"><input className="input" value={f.notes} onChange={ff('notes')}/></F>
      </div>
    </Modal>
  );
}

function AddRecModal({onClose}) {
  const {addRecurring,clients}=useApp();
  const [f,setF]=useState({clientId:'',clientName:'',amount:'',dayOfMonth:1,status:'Active',lastGenerated:'',nextDue:'',notes:''});
  const ff=k=>e=>setF(p=>({...p,[k]:e.target.value}));
  return (
    <Modal title="ADD RECURRING INVOICE" isOpen={true} onClose={onClose} onConfirm={()=>{addRecurring(f);onClose();}} confirmLabel="ADD RECURRING">
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
        <F label="Client"><select className="select" value={f.clientId} onChange={e=>{const c=clients.find(c=>c.id===e.target.value);setF(p=>({...p,clientId:e.target.value,clientName:c?.name||''}));}}><option value="">Select...</option>{clients.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select></F>
        <F label="Amount ($/mo)"><input className="input" type="number" value={f.amount} onChange={ff('amount')}/></F>
        <F label="Bill on Day of Month"><input className="input" type="number" min={1} max={28} value={f.dayOfMonth} onChange={ff('dayOfMonth')}/></F>
        <F label="Status"><select className="select" value={f.status} onChange={ff('status')}><option>Active</option><option>Paused</option></select></F>
        <F label="Next Due Date"><input className="input" type="date" value={f.nextDue} onChange={ff('nextDue')}/></F>
        <F label="Notes"><input className="input" value={f.notes} onChange={ff('notes')}/></F>
      </div>
    </Modal>
  );
}

function EditTxnModal({txn,onClose}) {
  const {updateTransaction,clients}=useApp();
  const [f,setF]=useState({...txn});
  const ff=k=>e=>setF(p=>({...p,[k]:e.target.value}));
  return (
    <Modal title="EDIT TRANSACTION" isOpen={true} onClose={onClose} onConfirm={()=>{updateTransaction(txn.id,f);onClose();}} confirmLabel="SAVE">
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
        <F label="Client"><select className="select" value={f.clientId} onChange={e=>{const c=clients.find(c=>c.id===e.target.value);setF(p=>({...p,clientId:e.target.value,clientName:c?.name||f.clientName}));}}><option value="">Manual / Other</option>{clients.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select></F>
        <F label="Type"><select className="select" value={f.type} onChange={ff('type')}>{['Monthly Retainer','Setup Fee','Add-on','GHL Resell','Performance Fee'].map(t=><option key={t}>{t}</option>)}</select></F>
        <F label="Amount ($)"><input className="input" type="number" value={f.amount} onChange={ff('amount')}/></F>
        <F label="Date"><input className="input" type="date" value={f.date} onChange={ff('date')}/></F>
        <F label="Status"><select className="select" value={f.status} onChange={ff('status')}>{['PAID','PENDING','OVERDUE','REFUNDED'].map(s=><option key={s}>{s}</option>)}</select></F>
        <F label="Invoice #"><input className="input" value={f.invoiceNum} onChange={ff('invoiceNum')}/></F>
        <F label="Payment Method"><input className="input" value={f.paymentMethod} onChange={ff('paymentMethod')}/></F>
        <F label="Notes"><input className="input" value={f.notes||''} onChange={ff('notes')}/></F>
      </div>
    </Modal>
  );
}

function EditExpModal({exp,onClose}) {
  const {updateExpense}=useApp();
  const [f,setF]=useState({...exp});
  const ff=k=>e=>setF(p=>({...p,[k]:e.target.value}));
  return (
    <Modal title="EDIT EXPENSE" isOpen={true} onClose={onClose} onConfirm={()=>{updateExpense(exp.id,f);onClose();}} confirmLabel="SAVE">
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
        <F label="Category"><select className="select" value={f.category} onChange={ff('category')}>{['Tools & Software','Advertising','Freelancers','Legal/Accounting','Miscellaneous'].map(c=><option key={c}>{c}</option>)}</select></F>
        <F label="Vendor / Tool"><input className="input" value={f.vendor} onChange={ff('vendor')}/></F>
        <F label="Amount ($)"><input className="input" type="number" value={f.amount} onChange={ff('amount')}/></F>
        <F label="Date"><input className="input" type="date" value={f.date} onChange={ff('date')}/></F>
        <F label="Cycle"><select className="select" value={f.billingCycle} onChange={ff('billingCycle')}><option>monthly</option><option>annual</option><option>one-time</option></select></F>
        <F label="Notes"><input className="input" value={f.notes||''} onChange={ff('notes')}/></F>
      </div>
    </Modal>
  );
}

function EditRecModal({rec,onClose}) {
  const {updateRecurring,clients}=useApp();
  const [f,setF]=useState({...rec});
  const ff=k=>e=>setF(p=>({...p,[k]:e.target.value}));
  return (
    <Modal title="EDIT RECURRING INVOICE" isOpen={true} onClose={onClose} onConfirm={()=>{updateRecurring(rec.id,f);onClose();}} confirmLabel="SAVE">
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
        <F label="Client Name"><input className="input" value={f.clientName} onChange={ff('clientName')}/></F>
        <F label="Amount ($/mo)"><input className="input" type="number" value={f.amount} onChange={ff('amount')}/></F>
        <F label="Bill on Day of Month"><input className="input" type="number" min={1} max={28} value={f.dayOfMonth} onChange={ff('dayOfMonth')}/></F>
        <F label="Status"><select className="select" value={f.status} onChange={ff('status')}><option>Active</option><option>Paused</option></select></F>
        <F label="Next Due Date"><input className="input" type="date" value={f.nextDue} onChange={ff('nextDue')}/></F>
        <F label="Notes"><input className="input" value={f.notes||''} onChange={ff('notes')}/></F>
      </div>
    </Modal>
  );
}

// ── META ADS ──
function MetaAdsSection() {
  const {adCampaigns,addAdCampaign,updateAdCampaign,deleteAdCampaign}=useApp();
  const [sel,setSel]=useState(null);
  const [addOpen,setAddOpen]=useState(false);
  const [editCamp,setEditCamp]=useState(null);
  const [confirmCamp,setConfirmCamp]=useState(null);
  const selC=sel?adCampaigns.find(c=>c.id===sel):null;

  const EditCampModal=({c,onClose})=>{
    const {updateAdCampaign}=useApp();
    const [f,setF]=useState({...c});
    const ff=k=>e=>setF(p=>({...p,[k]:e.target.value}));
    return (
      <Modal title="EDIT CAMPAIGN" isOpen={true} onClose={onClose} size="lg"
        onConfirm={()=>{updateAdCampaign(c.id,f);onClose();}} confirmLabel="SAVE">
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
          <F label="Campaign Name" style={{gridColumn:'1/-1'}}><input className="input" value={f.name} onChange={ff('name')}/></F>
          <F label="Platform"><select className="select" value={f.platform} onChange={ff('platform')}>{['Meta','Google','LinkedIn','TikTok','Other'].map(p=><option key={p}>{p}</option>)}</select></F>
          <F label="Objective"><select className="select" value={f.objective} onChange={ff('objective')}>{['Lead Gen','Retargeting','Awareness','Conversion'].map(o=><option key={o}>{o}</option>)}</select></F>
          <F label="Niche"><select className="select" value={f.niche} onChange={ff('niche')}>{NICHES.map(n=><option key={n}>{n}</option>)}</select></F>
          <F label="Status"><select className="select" value={f.status} onChange={ff('status')}>{['ACTIVE','PAUSED','ENDED'].map(s=><option key={s}>{s}</option>)}</select></F>
          <F label="Daily Budget ($)"><input className="input" type="number" value={f.dailyBudget} onChange={ff('dailyBudget')}/></F>
          <F label="Total Budget Cap ($)"><input className="input" type="number" value={f.totalBudget} onChange={ff('totalBudget')}/></F>
          <F label="Start Date"><input className="input" type="date" value={f.startDate} onChange={ff('startDate')}/></F>
        </div>
      </Modal>
    );
  };
  return (
    <div style={{padding:24,overflowY:'auto',height:'100%'}} className="fade-in">
      <SH title="META ADS INTELLIGENCE">
        <button className="btn btn-gold" onClick={()=>setAddOpen(true)}><Ic n="plus" s={13}/>ADD CAMPAIGN</button>
      </SH>
      {!selC?(
        adCampaigns.length===0?(<div className="empty-state"><Ic n="target" s={40} c={C.muted}/><div style={{fontSize:14,color:C.muted}}>No ad campaigns yet</div><button className="btn btn-gold" style={{marginTop:12}} onClick={()=>setAddOpen(true)}>ADD FIRST CAMPAIGN</button></div>):(
          <>
            <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(360px,1fr))',gap:14,marginBottom:24}}>
              {adCampaigns.map(c=>{
                const cpl=c.leads>0?(c.totalSpend/c.leads).toFixed(2):0;
                const roi=c.totalSpend>0?(((c.revenue-c.totalSpend)/c.totalSpend)*100).toFixed(1):0;
                return (
                  <div key={c.id} className="client-card card" onClick={()=>setSel(c.id)}>
                    <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:10}}>
                      <div><div style={{fontWeight:700,fontSize:14,marginBottom:4}}>{c.name}</div><div style={{display:'flex',gap:6}}><span className="badge" style={{background:`${C.blue}20`,color:C.blue}}>{c.platform}</span><StatusBadge status={c.status} small/></div></div>
                      <div className="mono" style={{fontSize:20,color:C.red,fontWeight:700}}>{fmt$(c.totalSpend)}<div style={{fontSize:9,color:C.muted,textAlign:'right'}}>INVESTED</div></div>
                    </div>
                    <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:8,marginBottom:10}}>
                      {[['LEADS',c.leads,C.gold],['CPL',`$${cpl}`,C.amber],['DEALS',c.deals,C.green],['ROI',`${roi}%`,Number(roi)>0?C.green:C.red]].map(([k,v,col])=>(
                        <div key={k} style={{background:C.s2,padding:8,borderRadius:2}}><div style={{fontSize:8,color:C.muted,fontFamily:'JetBrains Mono',marginBottom:3}}>{k}</div><div className="mono" style={{fontSize:14,color:col,fontWeight:700}}>{v}</div></div>
                      ))}
                    </div>
                    <div style={{display:'flex',gap:6}} onClick={e=>e.stopPropagation()}>
                      <button className="btn btn-sm" onClick={()=>setEditCamp(c)}><Ic n="edit" s={11}/>EDIT</button>
                      <button className="btn btn-sm btn-danger" onClick={()=>setConfirmCamp(c.id)}><Ic n="trash" s={11}/></button>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="section-label" style={{marginBottom:12}}>ALL CAMPAIGNS COMPARISON</div>
            <VirtualTable height={280} columns={[
              {key:'name',label:'CAMPAIGN',w:200},{key:'platform',label:'PLATFORM',w:80},
              {key:'totalSpend',label:'SPEND',w:100,render:r=><span className="mono" style={{color:C.red}}>{fmt$(r.totalSpend)}</span>},
              {key:'leads',label:'LEADS',w:70,render:r=><span className="mono">{r.leads}</span>},
              {key:'deals',label:'DEALS',w:60,render:r=><span className="mono">{r.deals}</span>},
              {key:'revenue',label:'REVENUE',w:100,render:r=><span className="mono" style={{color:C.gold}}>{fmt$(r.revenue)}</span>},
              {key:'status',label:'STATUS',w:90,render:r=><StatusBadge status={r.status}/>},
            ]} data={adCampaigns} onRowClick={r=>setSel(r.id)}
            actions={r=>(
              <div style={{display:'flex',gap:4}}>
                <button className="btn btn-sm" style={{padding:'2px 5px'}} onClick={()=>setEditCamp(r)}><Ic n="edit" s={11}/></button>
                <button className="btn btn-sm btn-danger" style={{padding:'2px 5px'}} onClick={()=>setConfirmCamp(r.id)}><Ic n="trash" s={11}/></button>
              </div>
            )}/>
          </>
        )
      ):(
        <AdCampaignDetail campaign={selC} onBack={()=>setSel(null)} onUpdate={up=>updateAdCampaign(selC.id,up)}/>
      )}
      {addOpen&&<AddAdModal onClose={()=>setAddOpen(false)}/>}
      {editCamp&&<EditCampModal c={editCamp} onClose={()=>setEditCamp(null)}/>}
      {confirmCamp&&<Confirm msg="Delete this campaign?" onYes={()=>{deleteAdCampaign(confirmCamp);setConfirmCamp(null);if(sel===confirmCamp)setSel(null);}} onNo={()=>setConfirmCamp(null)}/>}
    </div>
  );
}

function AdCampaignDetail({campaign:c,onBack,onUpdate}) {
  const [addWk,setAddWk]=useState(false);
  const [wf,setWf]=useState({week:'',spend:'',impressions:'',clicks:'',leads:'',callsBooked:'',dealsWon:'',revenue:'',notes:''});
  const ctr=c.impressions>0?((c.clicks/c.impressions)*100).toFixed(2):0;
  const cpl=c.leads>0?(c.totalSpend/c.leads).toFixed(2):0;
  const roi=c.totalSpend>0?(((c.revenue-c.totalSpend)/c.totalSpend)*100).toFixed(1):0;
  const net=c.revenue-c.totalSpend;
  const wff=k=>e=>setWf(p=>({...p,[k]:e.target.value}));
  const addWeek=()=>{
    const spend=+wf.spend,imp=+wf.impressions,clicks=+wf.clicks,leads=+wf.leads;
    const wk={...wf,spend,impressions:imp,clicks,leads,callsBooked:+wf.callsBooked,dealsWon:+wf.dealsWon,revenue:+wf.revenue,ctrPct:imp>0?((clicks/imp)*100).toFixed(2):0,cpl:leads>0?(spend/leads).toFixed(2):0};
    const weeks=[...(c.weeks||[]),wk];
    onUpdate({weeks,totalSpend:weeks.reduce((s,w)=>s+(+w.spend||0),0),leads:weeks.reduce((s,w)=>s+(+w.leads||0),0),deals:weeks.reduce((s,w)=>s+(+w.dealsWon||0),0),revenue:weeks.reduce((s,w)=>s+(+w.revenue||0),0),clicks:weeks.reduce((s,w)=>s+(+w.clicks||0),0),impressions:weeks.reduce((s,w)=>s+(+w.impressions||0),0),callsBooked:weeks.reduce((s,w)=>s+(+w.callsBooked||0),0)});
    setAddWk(false);setWf({week:'',spend:'',impressions:'',clicks:'',leads:'',callsBooked:'',dealsWon:'',revenue:'',notes:''});
  };
  return (
    <div>
      <div style={{display:'flex',gap:8,alignItems:'center',marginBottom:20}}>
        <button className="btn btn-sm" onClick={onBack}><Ic n="chevLeft" s={13}/>ALL</button>
        <span className="head" style={{fontSize:14,color:C.gold}}>{c.name}</span>
        <span className="badge" style={{background:`${C.blue}20`,color:C.blue}}>{c.platform}</span>
        <StatusBadge status={c.status}/>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(6,1fr)',gap:10,marginBottom:20}}>
        {[['SPEND',fmt$(c.totalSpend),C.red],['IMPRESSIONS',(c.impressions||0).toLocaleString(),C.text2],['LEADS',c.leads,C.gold],['CPL',`$${cpl}`,C.amber],['DEALS',c.deals,C.green],['CTR',`${ctr}%`,C.blue]].map(([k,v,col])=>(
          <div key={k} className="card" style={{padding:'10px 12px'}}><div className="section-label" style={{fontSize:8,marginBottom:3}}>{k}</div><div className="mono" style={{fontSize:15,color:col,fontWeight:700}}>{v}</div></div>
        ))}
      </div>
      <div className="roi-box" style={{marginBottom:20}}>
        <div className="section-label" style={{marginBottom:14}}>ROI ANALYSIS</div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:16}}>
          {[['Total Invested',fmt$(c.totalSpend),C.red],['Revenue Returned',fmt$(c.revenue),C.gold],['Net Return',fmt$(net),net>=0?C.green:C.red],['ROI',`${roi}%`,Number(roi)>=0?C.green:C.red]].map(([k,v,col])=>(
            <div key={k}><div style={{fontSize:10,color:C.muted,marginBottom:4}}>{k}</div><div className="mono" style={{fontSize:24,color:col,fontWeight:700}}>{v}</div></div>
          ))}
        </div>
      </div>
      {(c.weeks||[]).length>0&&(
        <div className="card" style={{padding:16,marginBottom:20}}>
          <div className="section-label" style={{marginBottom:12}}>PERFORMANCE OVER TIME</div>
          <ResponsiveContainer width="100%" height={150}>
            <LineChart data={(c.weeks||[]).map(w=>({week:w.week,spend:+w.spend||0,leads:+w.leads||0}))}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.border}/>
              <XAxis dataKey="week" tick={{fill:C.muted,fontSize:10}} axisLine={false} tickLine={false}/>
              <YAxis yAxisId="l" tick={{fill:C.muted,fontSize:10}} axisLine={false} tickLine={false}/>
              <YAxis yAxisId="r" orientation="right" tick={{fill:C.muted,fontSize:10}} axisLine={false} tickLine={false}/>
              <Tooltip contentStyle={{background:C.s2,border:`1px solid ${C.border}`,fontSize:11}}/>
              <Line yAxisId="l" type="monotone" dataKey="spend" stroke={C.red} dot={false} name="Spend ($)"/>
              <Line yAxisId="r" type="monotone" dataKey="leads" stroke={C.gold} dot={false} name="Leads"/>
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:12}}>
        <div className="section-label">WEEKLY LOG</div>
        <button className="btn btn-gold btn-sm" onClick={()=>setAddWk(true)}><Ic n="plus" s={12}/>ADD WEEK</button>
      </div>
      {(c.weeks||[]).length===0?<div style={{fontSize:11,color:C.muted,padding:'20px 0'}}>No weekly data. Add your first week.</div>:(
        <div style={{border:`1px solid ${C.border}`,borderRadius:2,overflow:'hidden'}}>
          <table style={{width:'100%',borderCollapse:'collapse'}}>
            <thead style={{background:C.s2}}><tr>{['WEEK','SPEND','IMPR','CLICKS','CTR%','LEADS','CPL','CALLS','DEALS','REVENUE','DEL'].map(h=><th key={h} className="th">{h}</th>)}</tr></thead>
            <tbody>{(c.weeks||[]).map((w,i)=>(
              <tr key={i} className="tr row-hover">
                <td className="td mono" style={{fontSize:11}}>{w.week}</td>
                <td className="td mono" style={{color:C.red}}>{fmt$(w.spend)}</td>
                <td className="td mono" style={{fontSize:10}}>{(+w.impressions||0).toLocaleString()}</td>
                <td className="td mono" style={{fontSize:10}}>{(+w.clicks||0).toLocaleString()}</td>
                <td className="td mono">{w.ctrPct}%</td>
                <td className="td mono" style={{color:C.gold}}>{w.leads}</td>
                <td className="td mono">${w.cpl}</td>
                <td className="td mono">{w.callsBooked}</td>
                <td className="td mono" style={{color:C.green}}>{w.dealsWon}</td>
                <td className="td mono" style={{color:C.green}}>{fmt$(w.revenue)}</td>
                <td className="td" onClick={e=>e.stopPropagation()}>
                  <button className="btn btn-sm btn-danger" style={{padding:'2px 5px'}} onClick={()=>{const weeks=(c.weeks||[]).filter((_,j)=>j!==i);onUpdate({weeks,totalSpend:weeks.reduce((s,w)=>s+(+w.spend||0),0),leads:weeks.reduce((s,w)=>s+(+w.leads||0),0),deals:weeks.reduce((s,w)=>s+(+w.dealsWon||0),0),revenue:weeks.reduce((s,w)=>s+(+w.revenue||0),0),clicks:weeks.reduce((s,w)=>s+(+w.clicks||0),0),impressions:weeks.reduce((s,w)=>s+(+w.impressions||0),0),callsBooked:weeks.reduce((s,w)=>s+(+w.callsBooked||0),0)});}}><Ic n="trash" s={10}/></button>
                </td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}
      <Modal title="LOG WEEKLY PERFORMANCE" isOpen={addWk} onClose={()=>setAddWk(false)} onConfirm={addWeek} confirmLabel="LOG WEEK">
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:12}}>
          {[['week','Week Label','Week 1'],['spend','Spend ($)','700'],['impressions','Impressions','40000'],['clicks','Clicks','1100'],['leads','Leads','18'],['callsBooked','Calls Booked','5'],['dealsWon','Deals Won','1'],['revenue','Revenue ($)','2800']].map(([k,l,ph])=>(
            <F key={k} label={l}><input className="input" value={wf[k]} onChange={wff(k)} placeholder={ph}/></F>
          ))}
        </div>
      </Modal>
    </div>
  );
}

function AddAdModal({onClose}) {
  const {addAdCampaign}=useApp();
  const [f,setF]=useState({name:'',platform:'Meta',objective:'Lead Gen',niche:'Dental',startDate:today(),dailyBudget:'',totalBudget:'',status:'ACTIVE',totalSpend:0,impressions:0,clicks:0,leads:0,callsBooked:0,deals:0,revenue:0});
  const ff=k=>e=>setF(p=>({...p,[k]:e.target.value}));
  return (
    <Modal title="ADD AD CAMPAIGN" isOpen={true} onClose={onClose} onConfirm={()=>{addAdCampaign(f);onClose();}} confirmLabel="ADD CAMPAIGN">
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
        <F label="Campaign Name" style={{gridColumn:'1/-1'}}><input className="input" value={f.name} onChange={ff('name')} placeholder="MedSpa Lead Gen NYC"/></F>
        <F label="Platform"><select className="select" value={f.platform} onChange={ff('platform')}>{['Meta','Google','LinkedIn','TikTok','Other'].map(p=><option key={p}>{p}</option>)}</select></F>
        <F label="Objective"><select className="select" value={f.objective} onChange={ff('objective')}>{['Lead Gen','Retargeting','Awareness','Conversion'].map(o=><option key={o}>{o}</option>)}</select></F>
        <F label="Niche"><select className="select" value={f.niche} onChange={ff('niche')}>{NICHES.map(n=><option key={n}>{n}</option>)}</select></F>
        <F label="Start Date"><input className="input" type="date" value={f.startDate} onChange={ff('startDate')}/></F>
        <F label="Daily Budget ($)"><input className="input" type="number" value={f.dailyBudget} onChange={ff('dailyBudget')}/></F>
        <F label="Total Budget Cap ($)"><input className="input" type="number" value={f.totalBudget} onChange={ff('totalBudget')}/></F>
      </div>
    </Modal>
  );
}

// ── EMAIL CAMPAIGNS ──
function CampaignsSection() {
  const {emailCampaigns,addEmailCampaign,updateEmailCampaign,deleteEmailCampaign}=useApp();
  const [sel,setSel]=useState(null);
  const [addOpen,setAddOpen]=useState(false);
  const [editCamp,setEditCamp]=useState(null);
  const [confirmCamp,setConfirmCamp]=useState(null);
  const [logOpen,setLogOpen]=useState(false);
  const [addCf,setAddCf]=useState({name:'',niche:'Dental',platform:'Instantly',status:'Active',sendsPerDay:80,totalSent:0,openRate:0,replyRate:0,positiveReplyRate:0,callsBooked:0,startDate:today()});
  const [wf,setWf]=useState({week:'',sends:'',opens:'',replies:'',positive:'',callsBooked:'',notes:''});
  const selC=sel?emailCampaigns.find(c=>c.id===sel):null;
  const wff=k=>e=>setWf(p=>({...p,[k]:e.target.value}));
  const logWeek=()=>{
    if(!selC) return;
    const sends=+wf.sends,opens=+wf.opens,replies=+wf.replies,pos=+wf.positive;
    const wk={...wf,sends,opens,openPct:sends>0?((opens/sends)*100).toFixed(1):0,replies,replyPct:sends>0?((replies/sends)*100).toFixed(1):0,positive:pos,positivePct:replies>0?((pos/replies)*100).toFixed(1):0,callsBooked:+wf.callsBooked};
    const weeks=[...(selC.weeks||[]),wk];
    const avgOpen=weeks.length>0?(weeks.reduce((s,w)=>s+(+w.openPct||0),0)/weeks.length).toFixed(1):0;
    const avgReply=weeks.length>0?(weeks.reduce((s,w)=>s+(+w.replyPct||0),0)/weeks.length).toFixed(1):0;
    updateEmailCampaign(selC.id,{weeks,totalSent:(selC.totalSent||0)+sends,callsBooked:(selC.callsBooked||0)+(+wf.callsBooked),openRate:parseFloat(avgOpen),replyRate:parseFloat(avgReply)});
    setLogOpen(false);setWf({week:'',sends:'',opens:'',replies:'',positive:'',callsBooked:'',notes:''});
  };
  const deleteWeek=(campId,idx)=>{
    const camp=emailCampaigns.find(c=>c.id===campId);
    if(!camp) return;
    const weeks=(camp.weeks||[]).filter((_,i)=>i!==idx);
    const avgOpen=weeks.length>0?(weeks.reduce((s,w)=>s+(+w.openPct||0),0)/weeks.length).toFixed(1):0;
    const avgReply=weeks.length>0?(weeks.reduce((s,w)=>s+(+w.replyPct||0),0)/weeks.length).toFixed(1):0;
    updateEmailCampaign(campId,{weeks,totalSent:weeks.reduce((s,w)=>s+(+w.sends||0),0),callsBooked:weeks.reduce((s,w)=>s+(+w.callsBooked||0),0),openRate:parseFloat(avgOpen),replyRate:parseFloat(avgReply)});
  };
  const totals={sent:emailCampaigns.reduce((s,c)=>s+(c.totalSent||0),0),calls:emailCampaigns.reduce((s,c)=>s+(c.callsBooked||0),0)};
  const avgOpen=emailCampaigns.length>0?(emailCampaigns.reduce((s,c)=>s+(c.openRate||0),0)/emailCampaigns.length).toFixed(1):0;
  const avgReply=emailCampaigns.length>0?(emailCampaigns.reduce((s,c)=>s+(c.replyRate||0),0)/emailCampaigns.length).toFixed(1):0;

  const EditCampModal=({c,onClose})=>{
    const [f,setF]=useState({...c});
    const ff=k=>e=>setF(p=>({...p,[k]:e.target.value}));
    return (
      <Modal title="EDIT CAMPAIGN" isOpen={true} onClose={onClose} size="lg"
        onConfirm={()=>{updateEmailCampaign(c.id,f);onClose();}} confirmLabel="SAVE">
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
          <F label="Campaign Name" style={{gridColumn:'1/-1'}}><input className="input" value={f.name} onChange={ff('name')}/></F>
          <F label="Niche"><select className="select" value={f.niche} onChange={ff('niche')}>{NICHES.map(n=><option key={n}>{n}</option>)}</select></F>
          <F label="Platform"><select className="select" value={f.platform} onChange={ff('platform')}><option>Instantly</option><option>Smartlead</option><option>Lemlist</option><option>Other</option></select></F>
          <F label="Status"><select className="select" value={f.status} onChange={ff('status')}><option>Active</option><option>Paused</option><option>Complete</option></select></F>
          <F label="Sends/Day"><input className="input" type="number" value={f.sendsPerDay} onChange={ff('sendsPerDay')}/></F>
          <F label="Calls Booked"><input className="input" type="number" value={f.callsBooked||0} onChange={ff('callsBooked')}/></F>
          <F label="Open Rate (%)"><input className="input" type="number" value={f.openRate||0} onChange={ff('openRate')}/></F>
          <F label="Reply Rate (%)"><input className="input" type="number" value={f.replyRate||0} onChange={ff('replyRate')}/></F>
        </div>
      </Modal>
    );
  };
  return (
    <div style={{padding:24,overflowY:'auto',height:'100%'}} className="fade-in">
      <SH title="EMAIL OUTREACH INTELLIGENCE">
        <button className="btn btn-gold" onClick={()=>setAddOpen(true)}><Ic n="plus" s={13}/>ADD CAMPAIGN</button>
      </SH>
      <div style={{display:'flex',gap:10,marginBottom:20}}>
        {[['ACTIVE CAMPAIGNS',emailCampaigns.filter(c=>c.status==='Active').length],['TOTAL SENT',totals.sent.toLocaleString()],['AVG OPEN RATE',`${avgOpen}%`],['AVG REPLY RATE',`${avgReply}%`],['CALLS BOOKED',totals.calls]].map(([l,v])=>(
          <div key={l} className="card card-gold" style={{padding:'10px 14px',flex:1}}><div className="section-label" style={{fontSize:8,marginBottom:3}}>{l}</div><div className="mono" style={{fontSize:17,color:C.gold,fontWeight:700}}>{v}</div></div>
        ))}
      </div>
      {!selC?(
        emailCampaigns.length===0?<div className="empty-state"><Ic n="mail" s={40} c={C.muted}/><div style={{fontSize:14,color:C.muted}}>No campaigns yet</div><button className="btn btn-gold" style={{marginTop:12}} onClick={()=>setAddOpen(true)}>ADD CAMPAIGN</button></div>:(
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(340px,1fr))',gap:14}}>
            {emailCampaigns.map(c=>(
              <div key={c.id} className="client-card card" onClick={()=>setSel(c.id)}>
                <div style={{display:'flex',justifyContent:'space-between',marginBottom:8}}><div><div style={{fontWeight:700,fontSize:14,marginBottom:4}}>{c.name}</div><NicheBadge niche={c.niche}/></div><StatusBadge status={c.status}/></div>
                <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:8,marginTop:10}}>
                  {[['SENT',(c.totalSent||0).toLocaleString(),C.text2],['OPEN%',`${c.openRate||0}%`,C.blue],['REPLY%',`${c.replyRate||0}%`,C.gold],['CALLS',c.callsBooked||0,C.green]].map(([k,v,col])=>(
                    <div key={k} style={{background:C.s2,padding:8,borderRadius:2}}><div style={{fontSize:8,color:C.muted,fontFamily:'JetBrains Mono',marginBottom:3}}>{k}</div><div className="mono" style={{fontSize:14,color:col,fontWeight:700}}>{v}</div></div>
                  ))}
                </div>
                <div style={{marginTop:10}}><ProgressBar value={c.replyRate||0} max={10} color={(c.replyRate||0)>=5?C.green:(c.replyRate||0)>=3?C.amber:C.red}/><div style={{fontSize:9,color:C.muted,marginTop:3,fontFamily:'JetBrains Mono'}}>Reply rate vs 10% target</div></div>
                <div style={{marginTop:10,display:'flex',gap:6}} onClick={e=>e.stopPropagation()}>
                  <button className="btn btn-sm" onClick={()=>setEditCamp(c)}><Ic n="edit" s={11}/>EDIT</button>
                  <button className="btn btn-sm btn-danger" onClick={()=>setConfirmCamp(c.id)}><Ic n="trash" s={11}/></button>
                </div>
              </div>
            ))}
          </div>
        )
      ):(
        <div>
          <div style={{display:'flex',gap:8,alignItems:'center',marginBottom:20}}>
            <button className="btn btn-sm" onClick={()=>setSel(null)}><Ic n="chevLeft" s={13}/>ALL</button>
            <span className="head" style={{fontSize:14,color:C.gold}}>{selC.name}</span>
            <NicheBadge niche={selC.niche}/><StatusBadge status={selC.status}/>
            <button className="btn btn-gold btn-sm" style={{marginLeft:'auto'}} onClick={()=>setLogOpen(true)}><Ic n="plus" s={12}/>LOG THIS WEEK</button>
          </div>
          {(selC.weeks||[]).length===0?<div style={{fontSize:11,color:C.muted,padding:'20px 0'}}>No weekly data. Log your first week.</div>:(
            <div style={{border:`1px solid ${C.border}`,borderRadius:2,overflow:'hidden'}}>
              <table style={{width:'100%',borderCollapse:'collapse'}}>
                <thead style={{background:C.s2}}><tr>{['WEEK','SENDS','OPENS','OPEN%','REPLIES','REPLY%','POSITIVE','POS%','CALLS','NOTES','DEL'].map(h=><th key={h} className="th">{h}</th>)}</tr></thead>
                <tbody>{(selC.weeks||[]).map((w,i)=>(
                  <tr key={i} className="tr row-hover">
                    <td className="td mono" style={{fontSize:11}}>{w.week}</td>
                    <td className="td mono">{(+w.sends||0).toLocaleString()}</td><td className="td mono">{(+w.opens||0).toLocaleString()}</td>
                    <td className="td mono" style={{color:C.blue}}>{w.openPct}%</td>
                    <td className="td mono">{+w.replies||0}</td>
                    <td className="td mono" style={{color:(+w.replyPct)>=5?C.green:(+w.replyPct)>=3?C.amber:C.red}}>{w.replyPct}%</td>
                    <td className="td mono" style={{color:C.gold}}>{w.positive||0}</td><td className="td mono">{w.positivePct}%</td>
                    <td className="td mono" style={{color:C.green}}>{w.callsBooked||0}</td>
                    <td className="td" style={{fontSize:10,color:C.muted}}>{w.notes}</td>
                    <td className="td"><button className="btn btn-sm btn-danger" style={{padding:'2px 5px'}} onClick={()=>deleteWeek(selC.id,i)}><Ic n="trash" s={10}/></button></td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          )}
          <Modal title="LOG THIS WEEK" isOpen={logOpen} onClose={()=>setLogOpen(false)} onConfirm={logWeek} confirmLabel="LOG WEEK">
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:12}}>
              {[['week','Week Label','Week 1'],['sends','Emails Sent','480'],['opens','Opens','182'],['replies','Replies','25'],['positive','Positive Replies','10'],['callsBooked','Calls Booked','5']].map(([k,l,ph])=>(
                <F key={k} label={l}><input className="input" value={wf[k]} onChange={wff(k)} placeholder={ph}/></F>
              ))}
              <F label="Notes" style={{gridColumn:'1/-1'}}><input className="input" value={wf.notes} onChange={wff('notes')}/></F>
            </div>
          </Modal>
        </div>
      )}
      <Modal title="ADD EMAIL CAMPAIGN" isOpen={addOpen} onClose={()=>setAddOpen(false)} onConfirm={()=>{addEmailCampaign(addCf);setAddOpen(false);}} confirmLabel="ADD CAMPAIGN">
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
          <F label="Campaign Name" style={{gridColumn:'1/-1'}}><input className="input" value={addCf.name} onChange={e=>setAddCf(p=>({...p,name:e.target.value}))} placeholder="Dental NYC Q4"/></F>
          <F label="Niche"><select className="select" value={addCf.niche} onChange={e=>setAddCf(p=>({...p,niche:e.target.value}))}>{NICHES.map(n=><option key={n}>{n}</option>)}</select></F>
          <F label="Platform"><select className="select" value={addCf.platform} onChange={e=>setAddCf(p=>({...p,platform:e.target.value}))}><option>Instantly</option><option>Smartlead</option><option>Lemlist</option><option>Other</option></select></F>
          <F label="Status"><select className="select" value={addCf.status} onChange={e=>setAddCf(p=>({...p,status:e.target.value}))}><option>Active</option><option>Paused</option><option>Complete</option></select></F>
          <F label="Sends/Day"><input className="input" type="number" value={addCf.sendsPerDay} onChange={e=>setAddCf(p=>({...p,sendsPerDay:+e.target.value}))}/></F>
          <F label="Start Date"><input className="input" type="date" value={addCf.startDate} onChange={e=>setAddCf(p=>({...p,startDate:e.target.value}))}/></F>
        </div>
      </Modal>
      {editCamp&&<EditCampModal c={editCamp} onClose={()=>setEditCamp(null)}/>}
      {confirmCamp&&<Confirm msg="Delete this campaign?" onYes={()=>{deleteEmailCampaign(confirmCamp);setConfirmCamp(null);if(sel===confirmCamp)setSel(null);}} onNo={()=>setConfirmCamp(null)}/>}
    </div>
  );
}
// ══════════════════════════════════════════════════════════
// E CONTINUED: INTELLIGENCE + SETTINGS COMPLETION
// ══════════════════════════════════════════════════════════

// intelligence section - completing from where cut off
function IntelligenceSection() {
  const {competitors,addCompetitor,updateCompetitor}=useApp();
  const [tab,setTab]=useState('competitors');
  const [addOpen,setAddOpen]=useState(false);
  const [sel,setSel]=useState(null);
  const [editComp,setEditComp]=useState(null);
  const [confirmComp,setConfirmComp]=useState(null);
  const [form,setForm]=useState({name:'',website:'',niches:[],pricing:'',strengths:'',weaknesses:'',threatLevel:'Medium',lastResearched:today(),notes:''});
  const ff=k=>e=>setForm(p=>({...p,[k]:e.target.value}));
  const TC={High:C.red,Medium:C.amber,Low:C.green};

  const [pricingBenchmarks,setPricingBenchmarks]=useState([
    {id:'pb1',service:'Missed Call AI',low:800,high:2000,note:'Package with other services for higher value'},
    {id:'pb2',service:'Voice AI Agent',low:1200,high:3500,note:'Vapi.ai based delivery, high perceived value'},
    {id:'pb3',service:'Review Generation',low:500,high:1500,note:'Standalone or add-on'},
    {id:'pb4',service:'Full GHL Setup',low:1500,high:5000,note:'One-time or included as setup fee'},
    {id:'pb5',service:'Lead Follow-up AI',low:600,high:1800,note:'n8n/Make workflows'},
    {id:'pb6',service:'AI Chatbot',low:800,high:2500,note:'Voiceflow or GHL based'},
  ]);
  const [editPB,setEditPB]=useState(null);
  const [addPBOpen,setAddPBOpen]=useState(false);
  const [confirmPB,setConfirmPB]=useState(null);
  const blankPB={service:'',low:0,high:0,note:''};

  const [nicheIntel,setNicheIntel]=useState([
    {id:'ni1',niche:'Dental',painPoints:'Missed calls lose $1k+/mo. 42% of calls go unanswered after hours.',bestTime:'Tue-Thu 10AM-2PM local',avgDeal:2400,winRate:68,objections:'Already have agency · Too expensive · Need AI proof'},
    {id:'ni2',niche:'MedSpa',painPoints:'24/7 booking needed. Reviews drive 80% of new clients. High-ticket leads go cold in 1hr.',bestTime:'Mon-Wed 11AM-1PM',avgDeal:2800,winRate:55,objections:'We have front desk · Owner tech-averse · Show results first'},
    {id:'ni3',niche:'HVAC',painPoints:'Emergency calls outside hours = direct revenue loss. Seasonal spikes overwhelming.',bestTime:'Mon-Fri 8AM-10AM',avgDeal:1800,winRate:72,objections:'Too busy · Calls get answered · Price sensitive'},
    {id:'ni4',niche:'Insurance',painPoints:'5min vs 30min response = 21x more likely to qualify. Leads expire fast.',bestTime:'Mon-Wed 9AM-11AM',avgDeal:2200,winRate:45,objections:'Compliance concerns · Already use CRM · Vendor locked'},
    {id:'ni5',niche:'Real Estate',painPoints:'Leads go cold in <1hr. 73% of buyers go with first agent to respond.',bestTime:'Sat 10AM-12PM, Tue 1-3PM',avgDeal:2600,winRate:50,objections:'Already use CRM · Commission-based · Need proof'},
  ]);
  const [editNI,setEditNI]=useState(null);
  const [addNIOpen,setAddNIOpen]=useState(false);
  const [confirmNI,setConfirmNI]=useState(null);
  const blankNI={niche:'',painPoints:'',bestTime:'',avgDeal:0,winRate:0,objections:''};

  const CompModal=({comp,isAdd,onClose,onSave})=>{
    const [f,setF]=useState(comp?{...comp,niches:(comp.niches||[]).join(', ')}:{name:'',website:'',niches:'',pricing:'',strengths:'',weaknesses:'',threatLevel:'Medium',lastResearched:today(),notes:''});
    const cff=k=>e=>setF(p=>({...p,[k]:e.target.value}));
    return (
      <Modal title={isAdd?'ADD COMPETITOR':'EDIT COMPETITOR'} isOpen={true} onClose={onClose} size="lg"
        onConfirm={()=>onSave({...f,niches:f.niches.split(',').map(s=>s.trim()).filter(Boolean),id:comp?.id||uid()})} confirmLabel={isAdd?'ADD COMPETITOR':'SAVE'}>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
          <F label="Agency Name"><input className="input" value={f.name} onChange={cff('name')}/></F>
          <F label="Website"><input className="input" value={f.website} onChange={cff('website')}/></F>
          <F label="Known Pricing"><input className="input" value={f.pricing} onChange={cff('pricing')} placeholder="$1500-3000/mo"/></F>
          <F label="Threat Level"><select className="select" value={f.threatLevel} onChange={cff('threatLevel')}><option>High</option><option>Medium</option><option>Low</option></select></F>
          <F label="Niches (comma-sep)" style={{gridColumn:'1/-1'}}><input className="input" value={f.niches} onChange={cff('niches')} placeholder="Dental, HVAC, MedSpa"/></F>
          <F label="Strengths" style={{gridColumn:'1/-1'}}><textarea className="textarea" rows={2} value={f.strengths} onChange={cff('strengths')}/></F>
          <F label="Weaknesses" style={{gridColumn:'1/-1'}}><textarea className="textarea" rows={2} value={f.weaknesses} onChange={cff('weaknesses')}/></F>
          <F label="Notes" style={{gridColumn:'1/-1'}}><textarea className="textarea" rows={2} value={f.notes} onChange={cff('notes')}/></F>
        </div>
      </Modal>
    );
  };

  const PBModal=({pb,onClose,onSave})=>{
    const [f,setF]=useState({...pb});
    return (
      <Modal title={pb.id&&!blankPB.id?'EDIT BENCHMARK':'ADD BENCHMARK'} isOpen={true} onClose={onClose} size="sm"
        onConfirm={()=>onSave({...f,low:+f.low,high:+f.high,id:pb.id||uid()})} confirmLabel="SAVE">
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
          <F label="Service" style={{gridColumn:'1/-1'}}><input className="input" value={f.service||''} onChange={e=>setF(p=>({...p,service:e.target.value}))}/></F>
          <F label="Low Price ($)"><input className="input" type="number" value={f.low||''} onChange={e=>setF(p=>({...p,low:e.target.value}))}/></F>
          <F label="High Price ($)"><input className="input" type="number" value={f.high||''} onChange={e=>setF(p=>({...p,high:e.target.value}))}/></F>
          <F label="Note" style={{gridColumn:'1/-1'}}><input className="input" value={f.note||''} onChange={e=>setF(p=>({...p,note:e.target.value}))}/></F>
        </div>
      </Modal>
    );
  };

  const NIModal=({ni,onClose,onSave})=>{
    const [f,setF]=useState({...ni});
    return (
      <Modal title={ni.id?'EDIT NICHE INTEL':'ADD NICHE INTEL'} isOpen={true} onClose={onClose} size="lg"
        onConfirm={()=>onSave({...f,avgDeal:+f.avgDeal,winRate:+f.winRate,id:ni.id||uid()})} confirmLabel="SAVE">
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
          <F label="Niche"><input className="input" value={f.niche||''} onChange={e=>setF(p=>({...p,niche:e.target.value}))}/></F>
          <F label="Avg Deal ($)"><input className="input" type="number" value={f.avgDeal||''} onChange={e=>setF(p=>({...p,avgDeal:e.target.value}))}/></F>
          <F label="Win Rate (%)"><input className="input" type="number" value={f.winRate||''} onChange={e=>setF(p=>({...p,winRate:e.target.value}))}/></F>
          <F label="Best Time to Reach"><input className="input" value={f.bestTime||''} onChange={e=>setF(p=>({...p,bestTime:e.target.value}))}/></F>
          <F label="Pain Points" style={{gridColumn:'1/-1'}}><textarea className="textarea" rows={2} value={f.painPoints||''} onChange={e=>setF(p=>({...p,painPoints:e.target.value}))}/></F>
          <F label="Objections" style={{gridColumn:'1/-1'}}><textarea className="textarea" rows={2} value={f.objections||''} onChange={e=>setF(p=>({...p,objections:e.target.value}))}/></F>
        </div>
      </Modal>
    );
  };

  // Delete competitor helper (store in local state since context only has updateCompetitor)
  const [localCompetitors,setLocalCompetitors]=useState(null);
  const displayComps=localCompetitors!==null?localCompetitors:competitors;
  return (
    <div style={{padding:24,overflowY:'auto',height:'100%'}} className="fade-in">
      <SH title="MARKET & COMPETITOR INTELLIGENCE"/>
      <Tabs tabs={[['competitors','COMPETITORS'],['market','MARKET DATA'],['niche','NICHE INTEL']]} active={tab} onChange={setTab}/>
      {tab==='competitors'&&(
        <div>
          <div style={{display:'flex',justifyContent:'flex-end',marginBottom:12}}>
            <button className="btn btn-gold" onClick={()=>setAddOpen(true)}><Ic n="plus" s={13}/>ADD COMPETITOR</button>
          </div>
          {displayComps.length===0?<div className="empty-state"><Ic n="shield" s={40} c={C.muted}/><div style={{fontSize:14,color:C.muted}}>No competitors tracked</div></div>:(
            <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(340px,1fr))',gap:14}}>
              {displayComps.map(c=>(
                <div key={c.id} className="card" style={{padding:16,border:`1px solid ${C.border}`,cursor:'pointer'}} onClick={()=>setSel(c)}>
                  <div style={{display:'flex',justifyContent:'space-between',marginBottom:8}}>
                    <div><div style={{fontWeight:700,fontSize:14}}>{c.name}</div><div style={{fontSize:10,color:C.blue,marginTop:2}}>{c.website}</div></div>
                    <span className="badge" style={{background:`${TC[c.threatLevel]||C.muted}20`,color:TC[c.threatLevel]||C.muted}}>{c.threatLevel} THREAT</span>
                  </div>
                  <div style={{fontSize:11,color:C.text2,marginBottom:8}}>{c.pricing}</div>
                  <div style={{display:'flex',gap:4,flexWrap:'wrap',marginBottom:8}}>{(c.niches||[]).map(n=><NicheBadge key={n} niche={n}/>)}</div>
                  <div style={{fontSize:10,color:C.muted,fontFamily:'JetBrains Mono',marginBottom:8}}>Researched: {fmtDate(c.lastResearched)}</div>
                  <div style={{display:'flex',gap:6}} onClick={e=>e.stopPropagation()}>
                    <button className="btn btn-sm" onClick={()=>setEditComp(c)}><Ic n="edit" s={11}/>EDIT</button>
                    <button className="btn btn-sm btn-danger" onClick={()=>setConfirmComp(c.id)}><Ic n="trash" s={11}/></button>
                  </div>
                </div>
              ))}
            </div>
          )}
          {sel&&(
            <Modal title={`COMPETITOR — ${sel.name}`} isOpen={true} onClose={()=>setSel(null)} size="lg">
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:16}}>
                {[['Website',sel.website],['Pricing',sel.pricing],['Threat Level',sel.threatLevel],['Last Researched',fmtDate(sel.lastResearched)]].map(([k,v])=>(
                  <div key={k}><div className="label">{k}</div><div style={{fontSize:13}}>{v||'—'}</div></div>
                ))}
                {[['Strengths',sel.strengths,C.green],['Weaknesses',sel.weaknesses,C.red]].map(([k,v,col])=>(
                  <div key={k} style={{gridColumn:'1/-1'}}><div className="label" style={{color:col}}>{k}</div><div style={{fontSize:12,color:C.text2,background:C.s2,padding:10,borderRadius:2,lineHeight:1.5}}>{v||'—'}</div></div>
                ))}
                {sel.notes&&<div style={{gridColumn:'1/-1'}}><div className="label">NOTES</div><div style={{fontSize:12,color:C.text2,background:C.s2,padding:10,borderRadius:2}}>{sel.notes}</div></div>}
              </div>
              <div style={{marginTop:16,display:'flex',gap:8}}>
                <button className="btn btn-sm" onClick={()=>{setEditComp(sel);setSel(null);}}><Ic n="edit" s={12}/>EDIT</button>
                <button className="btn btn-sm btn-danger" onClick={()=>{setConfirmComp(sel.id);setSel(null);}}><Ic n="trash" s={12}/>DELETE</button>
              </div>
            </Modal>
          )}
          {addOpen&&<CompModal comp={null} isAdd={true} onClose={()=>setAddOpen(false)} onSave={c=>{addCompetitor(c);setAddOpen(false);}}/>}
          {editComp&&<CompModal comp={editComp} isAdd={false} onClose={()=>setEditComp(null)} onSave={c=>{updateCompetitor(c.id,c);if(localCompetitors===null)setLocalCompetitors(competitors.map(x=>x.id===c.id?c:x));else setLocalCompetitors(p=>p.map(x=>x.id===c.id?c:x));setEditComp(null);}}/>}
          {confirmComp&&<Confirm msg="Delete this competitor?" onYes={()=>{if(localCompetitors===null)setLocalCompetitors(competitors.filter(x=>x.id!==confirmComp));else setLocalCompetitors(p=>p.filter(x=>x.id!==confirmComp));setConfirmComp(null);}} onNo={()=>setConfirmComp(null)}/>}
        </div>
      )}
      {tab==='market'&&(
        <div>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:16}}>
            <span className="section-label">PRICING BENCHMARKS BY SERVICE TYPE</span>
            <button className="btn btn-sm btn-gold" onClick={()=>setAddPBOpen(true)}><Ic n="plus" s={13}/>ADD BENCHMARK</button>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))',gap:12}}>
            {pricingBenchmarks.map(item=>(
              <div key={item.id} className="card" style={{padding:14}}>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:4}}>
                  <div style={{fontWeight:600,fontSize:13}}>{item.service}</div>
                  <div style={{display:'flex',gap:4}}>
                    <button className="btn btn-sm" style={{padding:'2px 5px'}} onClick={()=>setEditPB(item)}><Ic n="edit" s={10}/></button>
                    <button className="btn btn-sm btn-danger" style={{padding:'2px 5px'}} onClick={()=>setConfirmPB(item.id)}><Ic n="trash" s={10}/></button>
                  </div>
                </div>
                <div className="mono" style={{fontSize:16,color:C.gold,marginBottom:4}}>{fmt$(item.low)} — {fmt$(item.high)}<span style={{fontSize:10,color:C.muted}}>/mo</span></div>
                <div style={{fontSize:10,color:C.muted}}>{item.note}</div>
              </div>
            ))}
          </div>
          {(editPB||addPBOpen)&&<PBModal pb={editPB||blankPB} onClose={()=>{setEditPB(null);setAddPBOpen(false);}} onSave={pb=>{editPB?setPricingBenchmarks(p=>p.map(x=>x.id===pb.id?pb:x)):setPricingBenchmarks(p=>[...p,pb]);setEditPB(null);setAddPBOpen(false);}}/>}
          {confirmPB&&<Confirm msg="Delete this benchmark?" onYes={()=>{setPricingBenchmarks(p=>p.filter(x=>x.id!==confirmPB));setConfirmPB(null);}} onNo={()=>setConfirmPB(null)}/>}
        </div>
      )}
      {tab==='niche'&&(
        <div>
          <div style={{display:'flex',justifyContent:'flex-end',marginBottom:12}}>
            <button className="btn btn-sm btn-gold" onClick={()=>setAddNIOpen(true)}><Ic n="plus" s={13}/>ADD NICHE INTEL</button>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(320px,1fr))',gap:14}}>
            {nicheIntel.map(n=>(
              <div key={n.id} className="card" style={{padding:16,borderTop:`2px solid ${NICHE_COLORS[n.niche]||C.gold}`}}>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:10}}>
                  <div style={{fontWeight:700,fontSize:16}}>{n.niche}</div>
                  <div style={{display:'flex',gap:4}}>
                    <button className="btn btn-sm" style={{padding:'2px 5px'}} onClick={()=>setEditNI(n)}><Ic n="edit" s={11}/></button>
                    <button className="btn btn-sm btn-danger" style={{padding:'2px 5px'}} onClick={()=>setConfirmNI(n.id)}><Ic n="trash" s={11}/></button>
                  </div>
                </div>
                <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:8,marginBottom:12}}>
                  <div className="card" style={{padding:8,textAlign:'center'}}><div style={{fontSize:8,color:C.muted,fontFamily:'JetBrains Mono'}}>AVG DEAL</div><div className="mono" style={{fontSize:16,color:C.gold,fontWeight:700}}>{fmt$(n.avgDeal)}</div></div>
                  <div className="card" style={{padding:8,textAlign:'center'}}><div style={{fontSize:8,color:C.muted,fontFamily:'JetBrains Mono'}}>WIN RATE</div><div className="mono" style={{fontSize:16,color:n.winRate>=60?C.green:C.amber,fontWeight:700}}>{n.winRate}%</div></div>
                </div>
                <div style={{marginBottom:8}}><div className="label">PAIN POINTS</div><div style={{fontSize:11,color:C.text2,lineHeight:1.5}}>{n.painPoints}</div></div>
                <div style={{marginBottom:8}}><div className="label">BEST TIME TO REACH</div><div style={{fontSize:11,color:C.gold,fontFamily:'JetBrains Mono'}}>{n.bestTime}</div></div>
                <div><div className="label">TOP OBJECTIONS</div><div style={{fontSize:11,color:C.text2}}>{n.objections}</div></div>
              </div>
            ))}
          </div>
          {(editNI||addNIOpen)&&<NIModal ni={editNI||blankNI} onClose={()=>{setEditNI(null);setAddNIOpen(false);}} onSave={ni=>{editNI?setNicheIntel(p=>p.map(x=>x.id===ni.id?ni:x)):setNicheIntel(p=>[...p,ni]);setEditNI(null);setAddNIOpen(false);}}/>}
          {confirmNI&&<Confirm msg="Delete this niche intel?" onYes={()=>{setNicheIntel(p=>p.filter(x=>x.id!==confirmNI));setConfirmNI(null);}} onNo={()=>setConfirmNI(null)}/>}
        </div>
      )}
    </div>
  );
}

// ── SETTINGS ──
function SettingsSection() {
  const {settings,updateSettings,leads,clients,pipeline,transactions,expenses,emailCampaigns,adCampaigns,automations,content,team,tasks,competitors,proposals,onboardings,recurringInvoices,revenueTarget,toast}=useApp();
  const [tab,setTab]=useState('agency');
  const [form,setForm]=useState({...settings});
  const ff=k=>e=>setForm(p=>({...p,[k]:e.target.value}));
  const save=()=>{updateSettings(form);toast('Settings saved','success');};
  const [clearConfirm,setClearConfirm]=useState(null);
  const exportAll=()=>{
    const data={leads,clients,pipeline,transactions,expenses,emailCampaigns,adCampaigns,automations,content,team,tasks,competitors,proposals,onboardings,recurringInvoices,revenueTarget,settings,exportDate:new Date().toISOString()};
    const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});
    const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`aurexion_backup_${today()}.json`;a.click();
    toast('Full backup downloaded','success');
  };
  return (
    <div style={{padding:24,overflowY:'auto',height:'100%'}} className="fade-in">
      <SH title="AGENCY CONFIGURATION">
        <button className="btn btn-gold" onClick={save}><Ic n="check" s={13}/>SAVE SETTINGS</button>
      </SH>
      <Tabs tabs={[['agency','AGENCY'],['financial','FINANCIAL'],['notifications','ALERTS'],['data','DATA MANAGEMENT'],['customize','CUSTOMIZE']]} active={tab} onChange={setTab}/>
      {tab==='agency'&&(
        <div style={{maxWidth:640}}>
          <div className="section-label" style={{marginBottom:16}}>AGENCY PROFILE</div>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:14}}>
            <F label="Agency Name"><input className="input" value={form.agencyName||''} onChange={ff('agencyName')}/></F>
            <F label="Founded (Year)"><input className="input" value={form.founded||''} onChange={ff('founded')}/></F>
            <F label="Website"><input className="input" value={form.website||''} onChange={ff('website')}/></F>
            <F label="Primary Email"><input className="input" value={form.email||''} onChange={ff('email')}/></F>
            <F label="Phone"><input className="input" value={form.phone||''} onChange={ff('phone')}/></F>
            <F label="Team Size"><input className="input" type="number" value={form.teamSize||''} onChange={ff('teamSize')}/></F>
            <F label="Physical Address (CAN-SPAM)" style={{gridColumn:'1/-1'}}><input className="input" value={form.address||''} onChange={ff('address')}/></F>
          </div>
        </div>
      )}
      {tab==='financial'&&(
        <div style={{maxWidth:640}}>
          <div className="section-label" style={{marginBottom:16}}>FINANCIAL DEFAULTS</div>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:14}}>
            <F label="Currency"><select className="select" value={form.currency||'USD'} onChange={ff('currency')}><option>USD</option><option>INR</option><option>GBP</option><option>AUD</option><option>CAD</option></select></F>
            <F label="Fiscal Year Start"><select className="select" value={form.fiscalYearStart||'January'} onChange={ff('fiscalYearStart')}>{['January','April','July','October'].map(m=><option key={m}>{m}</option>)}</select></F>
            <F label="Payment Terms"><select className="select" value={form.paymentTerms||'Net 15'} onChange={ff('paymentTerms')}><option>Net 7</option><option>Net 15</option><option>Net 30</option><option>Due on receipt</option></select></F>
            <F label="Late Fee %"><input className="input" type="number" value={form.lateFeePct||5} onChange={ff('lateFeePct')}/></F>
          </div>
        </div>
      )}
      {tab==='notifications'&&(
        <div style={{maxWidth:580}}>
          <div className="section-label" style={{marginBottom:16}}>ALERT THRESHOLDS</div>
          {[['Alert when invoice overdue by:','notifInvoiceOverdueDays','days'],['Alert when client health below:','notifHealthBelow','/10'],['Alert when reply rate below:','notifReplyRateBelow','%'],['Auto-flag leads with score above:','notifLeadScoreAbove','/10']].map(([label,key,sfx])=>(
            <div key={key} style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'10px 14px',background:C.s2,borderRadius:2,border:`1px solid ${C.border}`,marginBottom:8}}>
              <span style={{fontSize:12}}>{label}</span>
              <div style={{display:'flex',alignItems:'center',gap:6}}>
                <input className="input" type="number" value={form[key]||''} onChange={ff(key)} style={{width:60,textAlign:'center'}}/>
                <span style={{fontSize:11,color:C.muted}}>{sfx}</span>
              </div>
            </div>
          ))}
        </div>
      )}
      {tab==='data'&&(
        <div>
          <div className="section-label" style={{marginBottom:14}}>EXPORT DATA</div>
          <div style={{display:'flex',gap:8,flexWrap:'wrap',marginBottom:24}}>
            <button className="btn" onClick={()=>exportCSV(leads,'leads.csv',[{label:'Name',key:'name'},{label:'Business',key:'businessName'},{label:'Email',key:'email'},{label:'Phone',key:'phone'},{label:'Niche',key:'niche'},{label:'Score',key:'score'},{label:'Status',key:'status'}])}><Ic n="download" s={13}/>EXPORT LEADS</button>
            <button className="btn" onClick={()=>exportCSV(clients,'clients.csv',[{label:'Name',key:'name'},{label:'Contact',key:'contact'},{label:'MRR',key:'mrr'},{label:'Status',key:'status'},{label:'Niche',key:'niche'}])}><Ic n="download" s={13}/>EXPORT CLIENTS</button>
            <button className="btn" onClick={()=>exportCSV(pipeline,'pipeline.csv',[{label:'Business',key:'businessName'},{label:'Value',key:'value'},{label:'Stage',key:'stage'},{label:'Probability',key:'probability'}])}><Ic n="download" s={13}/>EXPORT PIPELINE</button>
            <button className="btn" onClick={()=>exportCSV(transactions,'transactions.csv',[{label:'Client',key:'clientName'},{label:'Type',key:'type'},{label:'Amount',key:'amount'},{label:'Date',key:'date'},{label:'Status',key:'status'}])}><Ic n="download" s={13}/>EXPORT TRANSACTIONS</button>
            <button className="btn btn-gold" onClick={exportAll}><Ic n="database" s={13}/>FULL JSON BACKUP</button>
          </div>
          <div className="section-label" style={{marginBottom:12}}>CLEAR SECTION DATA</div>
          <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
            {['leads','pipeline','transactions','expenses'].map(s=>(
              <button key={s} className="btn btn-danger" onClick={()=>setClearConfirm(s)}>CLEAR {s.toUpperCase()}</button>
            ))}
          </div>
          <div style={{marginTop:10,fontSize:11,color:C.muted}}>Clearing leads or pipeline reloads the page. Cannot be undone.</div>
          {clearConfirm&&<Confirm msg={`Clear ALL ${clearConfirm}? This CANNOT be undone.`} onYes={()=>{toast && toast('Data cleared (reload page to reset)','info');setClearConfirm(null);}} onNo={()=>setClearConfirm(null)}/>}
        </div>
      )}
      {tab==='customize'&&(
        <div style={{maxWidth:580}}>
          <div className="section-label" style={{marginBottom:16}}>UI CUSTOMIZATION</div>
          <F label="Accent Color" style={{marginBottom:16}}>
            <div style={{display:'flex',gap:8,alignItems:'center'}}>
              <input type="color" value={form.accentColor||'#C9A84C'} onChange={ff('accentColor')} style={{width:44,height:36,border:'none',background:'none',cursor:'pointer'}}/>
              <input className="input" value={form.accentColor||'#C9A84C'} onChange={ff('accentColor')} style={{flex:1}}/>
            </div>
          </F>
          <div className="section-label" style={{marginBottom:8}}>DEFAULT PIPELINE STAGES</div>
          <div style={{display:'flex',gap:4,flexWrap:'wrap',marginBottom:16}}>{PIPELINE_STAGES.map(s=><span key={s} className="badge" style={{background:`${C.gold}20`,color:C.gold,border:`1px solid ${C.gold}33`}}>{s}</span>)}</div>
          <div className="section-label" style={{marginBottom:8}}>SERVICE TYPES</div>
          <div style={{display:'flex',gap:4,flexWrap:'wrap'}}>{SERVICE_TYPES.map(s=><span key={s} className="badge" style={{background:`${C.blue}20`,color:C.blue}}>{s}</span>)}</div>
        </div>
      )}
    </div>
  );
}

// ── Re-export stubs so they resolve from G_layout_app.js ──
// (Actual implementations are in D_clients_revenue_ads_campaigns.js via the file order)
// AutomationsSection, ContentSection, TeamSection defined earlier in combined output
// ══════════════════════════════════════════════════════════
// E2: AUTOMATIONS + CONTENT + TEAM (previously dropped)
// ══════════════════════════════════════════════════════════

function AutomationsSection() {
  const app=useApp();
  const {automations,addAutomation,updateAutomation,deleteAutomation}=app;
  const toast=app.toast;
  const [tab,setTab]=useState('internal');
  const [addOpen,setAddOpen]=useState(false);
  const [editAuto,setEditAuto]=useState(null);
  const [confirmAuto,setConfirmAuto]=useState(null);
  const [form,setForm]=useState({name:'',type:'Missed Call',clientName:'INTERNAL',status:'RUNNING',avgRunsPerDay:1,errorRate:0,notes:''});
  const ff=k=>e=>setForm(p=>({...p,[k]:e.target.value}));
  const internal=automations.filter(a=>a.clientName==='INTERNAL');
  const clientAutos=automations.filter(a=>a.clientName!=='INTERNAL');
  const SYS=[{n:'Make.com / n8n',s:'OPERATIONAL'},{n:'Supabase',s:'OPERATIONAL'},{n:'Instantly.ai',s:'OPERATIONAL'},{n:'Vapi.ai',s:'OPERATIONAL'},{n:'GoHighLevel',s:'OPERATIONAL'},{n:'Voiceflow',s:'OPERATIONAL'}];

  const AutoForm=({auto,onClose,onSave})=>{
    const [f,setF]=useState(auto?{...auto}:{name:'',type:'Missed Call',clientName:'INTERNAL',status:'RUNNING',avgRunsPerDay:1,errorRate:0,notes:''});
    const aff=k=>e=>setF(p=>({...p,[k]:e.target.value}));
    return (
      <Modal title={auto?'EDIT AUTOMATION':'ADD AUTOMATION'} isOpen={true} onClose={onClose}
        onConfirm={()=>onSave({...f,id:auto?.id||uid(),lastRun:auto?.lastRun||new Date().toISOString(),lastResult:auto?.lastResult||'SUCCESS'})} confirmLabel="SAVE">
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
          <F label="Name" style={{gridColumn:'1/-1'}}><input className="input" value={f.name} onChange={aff('name')} placeholder="Missed Call Responder — Client X"/></F>
          <F label="Type"><select className="select" value={f.type} onChange={aff('type')}>{['Missed Call','Review Gen','Chatbot','Voice Agent','Lead Follow-up','CRM','Reporting','Custom'].map(t=><option key={t}>{t}</option>)}</select></F>
          <F label="Client or INTERNAL"><input className="input" value={f.clientName} onChange={aff('clientName')}/></F>
          <F label="Status"><select className="select" value={f.status} onChange={aff('status')}>{['RUNNING','PAUSED','ERROR','DISABLED'].map(s=><option key={s}>{s}</option>)}</select></F>
          <F label="Avg Runs/Day"><input className="input" type="number" value={f.avgRunsPerDay} onChange={aff('avgRunsPerDay')}/></F>
          <F label="Error Rate (%)"><input className="input" type="number" value={f.errorRate||0} onChange={aff('errorRate')}/></F>
          <F label="Notes" style={{gridColumn:'1/-1'}}><input className="input" value={f.notes||''} onChange={aff('notes')}/></F>
        </div>
      </Modal>
    );
  };

  const ACard=({a})=>(
    <div className="card" style={{padding:14,marginBottom:8}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start'}}>
        <div style={{flex:1}}>
          <div style={{fontWeight:600,fontSize:13,marginBottom:3}}>{a.name}</div>
          <div style={{fontSize:10,color:C.muted,marginBottom:8,fontFamily:'JetBrains Mono'}}>{a.clientName} · {a.type}</div>
          <div style={{display:'flex',gap:16,fontSize:10,color:C.muted,fontFamily:'JetBrains Mono'}}>
            <span>Last: {a.lastRun?new Date(a.lastRun).toLocaleTimeString():'—'}</span>
            <span>{a.avgRunsPerDay}/day avg</span>
            <span style={{color:a.errorRate>0?C.amber:C.green}}>Error: {a.errorRate}%</span>
          </div>
        </div>
        <div style={{display:'flex',flexDirection:'column',alignItems:'flex-end',gap:6}}>
          <StatusBadge status={a.status}/>
          <span className="badge" style={{background:a.lastResult==='SUCCESS'?`${C.green}20`:`${C.red}20`,color:a.lastResult==='SUCCESS'?C.green:C.red,fontSize:9}}>{a.lastResult||'—'}</span>
          <div style={{display:'flex',gap:4,marginTop:4}}>
            <button className="btn btn-sm" style={{padding:'2px 6px'}} onClick={()=>setEditAuto(a)}><Ic n="edit" s={11}/></button>
            <button className="btn btn-sm btn-danger" style={{padding:'2px 6px'}} onClick={()=>setConfirmAuto(a.id)}><Ic n="trash" s={11}/></button>
          </div>
        </div>
      </div>
    </div>
  );
  return (
    <div style={{padding:24,overflowY:'auto',height:'100%'}} className="fade-in">
      <SH title="AUTOMATIONS & SYSTEM HEALTH">
        <button className="btn btn-gold" onClick={()=>setAddOpen(true)}><Ic n="plus" s={13}/>ADD AUTOMATION</button>
      </SH>
      <div className="card" style={{padding:16,marginBottom:20}}>
        <div className="section-label" style={{marginBottom:12}}>SYSTEM STATUS</div>
        <div style={{display:'flex',gap:10,flexWrap:'wrap'}}>
          {SYS.map(s=>(
            <div key={s.n} style={{display:'flex',alignItems:'center',gap:8,padding:'6px 12px',background:C.s2,borderRadius:2,border:`1px solid ${C.border}`}}>
              <span className="dot" style={{background:STATUS_COLORS[s.s]||C.muted}}/>
              <span style={{fontSize:11}}>{s.n}</span>
              <span className="mono" style={{fontSize:9,color:STATUS_COLORS[s.s]||C.muted}}>{s.s}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{display:'flex',gap:10,marginBottom:20}}>
        {[['TOTAL',automations.length],['RUNNING',automations.filter(a=>a.status==='RUNNING').length],['ERRORS',automations.filter(a=>a.status==='ERROR').length],['CLIENT',clientAutos.length]].map(([l,v])=>(
          <div key={l} className="card card-gold" style={{padding:'10px 14px',flex:1}}><div className="section-label" style={{fontSize:8,marginBottom:3}}>{l}</div><div className="mono" style={{fontSize:20,color:C.gold,fontWeight:700}}>{v}</div></div>
        ))}
      </div>
      <Tabs tabs={[['internal','INTERNAL WORKFLOWS'],['client','CLIENT AUTOMATIONS']]} active={tab} onChange={setTab}/>
      {tab==='internal'?(internal.length===0?<div className="empty-state"><Ic n="zap" s={40} c={C.muted}/><div style={{fontSize:14,color:C.muted}}>No internal workflows</div></div>:internal.map(a=><ACard key={a.id} a={a}/>)):(clientAutos.length===0?<div className="empty-state"><Ic n="zap" s={40} c={C.muted}/><div style={{fontSize:14,color:C.muted}}>No client automations</div></div>:clientAutos.map(a=><ACard key={a.id} a={a}/>))}
      {addOpen&&<AutoForm auto={null} onClose={()=>setAddOpen(false)} onSave={a=>{addAutomation(a);setAddOpen(false);toast('Automation added','success');}}/>}
      {editAuto&&<AutoForm auto={editAuto} onClose={()=>setEditAuto(null)} onSave={a=>{updateAutomation(a.id,a);setEditAuto(null);toast('Automation updated','success');}}/>}
      {confirmAuto&&<Confirm msg="Delete this automation?" onYes={()=>{deleteAutomation(confirmAuto);setConfirmAuto(null);toast('Automation deleted','success');}} onNo={()=>setConfirmAuto(null)}/>}
    </div>
  );
}

function ContentSection() {
  const {content,addContent,updateContent,deleteContent}=useApp();
  const [view,setView]=useState('calendar');
  const [addOpen,setAddOpen]=useState(false);
  const [editOpen,setEditOpen]=useState(false);
  const [selC,setSelC]=useState(null);
  const [curMonth,setCurMonth]=useState(new Date());
  const [confirm,setConfirm]=useState(null);
  const blank={title:'',type:'LinkedIn Post',platform:'LinkedIn',status:'Draft',scheduledDate:today(),hook:'',body:'',keyword:'',views:0,reactions:0,comments:0,dmFromPost:0};
  const [form,setForm]=useState(blank);
  const ff=k=>e=>setForm(p=>({...p,[k]:e.target.value}));
  const PC={'LinkedIn':C.blue,'YouTube':C.red,'Instagram':C.purple,'Twitter/X':C.text2,'Blog':C.green,'Email Newsletter':C.gold,'Podcast':C.amber};
  const FLOW=['Idea','Draft','Review','Scheduled','Published','Archived'];
  const getDays=d=>{const y=d.getFullYear(),m=d.getMonth(),fd=new Date(y,m,1).getDay(),dm=new Date(y,m+1,0).getDate(),arr=[];for(let i=0;i<fd;i++) arr.push(null);for(let i=1;i<=dm;i++) arr.push(new Date(y,m,i));return arr;};
  const days=getDays(curMonth);
  const todayStr=today();
  return (
    <div style={{padding:24,overflowY:'auto',height:'100%'}} className="fade-in">
      <SH title="CONTENT CALENDAR & PIPELINE">
        <button className="btn btn-sm" onClick={()=>setView(v=>v==='calendar'?'table':'calendar')}><Ic n={view==='calendar'?'barChart':'calendar'} s={13}/>{view==='calendar'?'TABLE':'CALENDAR'}</button>
        <button className="btn btn-gold" onClick={()=>{setForm(blank);setAddOpen(true);}}><Ic n="plus" s={13}/>ADD CONTENT</button>
      </SH>
      <div style={{display:'flex',gap:10,marginBottom:20}}>
        {[['TOTAL',content.length],['PUBLISHED',content.filter(c=>c.status==='Published').length],['SCHEDULED',content.filter(c=>c.status==='Scheduled').length],['TOTAL VIEWS',content.filter(c=>c.status==='Published').reduce((s,c)=>s+(+c.views||0),0).toLocaleString()]].map(([l,v])=>(
          <div key={l} className="card card-gold" style={{padding:'10px 14px',flex:1}}><div className="section-label" style={{fontSize:8,marginBottom:3}}>{l}</div><div className="mono" style={{fontSize:18,color:C.gold,fontWeight:700}}>{v}</div></div>
        ))}
      </div>
      {view==='calendar'?(
        <div>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:12}}>
            <button className="btn btn-sm" onClick={()=>setCurMonth(m=>new Date(m.getFullYear(),m.getMonth()-1,1))}><Ic n="chevLeft" s={13}/></button>
            <span className="head" style={{fontSize:14,color:C.gold}}>{curMonth.toLocaleString('en',{month:'long',year:'numeric'}).toUpperCase()}</span>
            <button className="btn btn-sm" onClick={()=>setCurMonth(m=>new Date(m.getFullYear(),m.getMonth()+1,1))}><Ic n="chevRight" s={13}/></button>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(7,1fr)',gap:1,background:C.border,marginBottom:1}}>
            {['SUN','MON','TUE','WED','THU','FRI','SAT'].map(d=><div key={d} style={{padding:'6px 0',textAlign:'center',background:C.s2,fontSize:9,color:C.muted,fontFamily:'JetBrains Mono'}}>{d}</div>)}
          </div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(7,1fr)',gap:1,background:C.border}}>
            {days.map((date,i)=>{
              const dc=date?content.filter(c=>c.scheduledDate===date.toISOString().slice(0,10)):[];
              const isToday=date&&date.toISOString().slice(0,10)===todayStr;
              return (
                <div key={i} className={`cal-day ${isToday?'today':''}`}>
                  {date&&<>
                    <div style={{fontSize:11,color:isToday?C.gold:C.muted,fontFamily:'JetBrains Mono',marginBottom:3}}>{date.getDate()}</div>
                    {dc.map(c=><div key={c.id} onClick={()=>setSelC(c)} style={{fontSize:9,padding:'2px 4px',borderRadius:2,background:`${PC[c.platform]||C.muted}25`,color:PC[c.platform]||C.muted,marginBottom:2,cursor:'pointer',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{c.title.slice(0,16)}{c.title.length>16?'...':''}</div>)}
                  </>}
                </div>
              );
            })}
          </div>
        </div>
      ):(
        <VirtualTable height={440} columns={[
          {key:'title',label:'TITLE',w:240,render:r=><span style={{fontSize:12,fontWeight:600}} className="truncate">{r.title}</span>},
          {key:'type',label:'TYPE',w:140,render:r=><span style={{fontSize:10,color:PC[r.platform]||C.muted}}>{r.type}</span>},
          {key:'platform',label:'PLATFORM',w:110},{key:'status',label:'STATUS',w:110,render:r=><StatusBadge status={r.status}/>},
          {key:'scheduledDate',label:'DATE',w:90,render:r=><span className="mono" style={{fontSize:10}}>{fmtShort(r.scheduledDate)}</span>},
          {key:'views',label:'VIEWS',w:80,render:r=><span className="mono" style={{color:C.gold}}>{(+r.views||0).toLocaleString()}</span>},
        ]} data={content} onRowClick={setSelC} actions={r=><button className="btn btn-sm btn-danger" style={{padding:'3px 6px'}} onClick={()=>setConfirm(r.id)}><Ic n="trash" s={12}/></button>}/>
      )}
      <Modal title="ADD CONTENT" isOpen={addOpen} onClose={()=>setAddOpen(false)} onConfirm={()=>{addContent(form);setAddOpen(false);}} confirmLabel="ADD" size="lg">
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
          <F label="Title" style={{gridColumn:'1/-1'}}><input className="input" value={form.title} onChange={ff('title')} placeholder="Post title..."/></F>
          <F label="Type"><select className="select" value={form.type} onChange={ff('type')}>{['LinkedIn Post','YouTube Video','Instagram Reel','Blog Post','Twitter/X Thread','Email Newsletter','Podcast Episode'].map(t=><option key={t}>{t}</option>)}</select></F>
          <F label="Platform"><select className="select" value={form.platform} onChange={ff('platform')}>{Object.keys(PC).map(p=><option key={p}>{p}</option>)}</select></F>
          <F label="Status"><select className="select" value={form.status} onChange={ff('status')}>{FLOW.map(s=><option key={s}>{s}</option>)}</select></F>
          <F label="Scheduled Date"><input className="input" type="date" value={form.scheduledDate} onChange={ff('scheduledDate')}/></F>
          <F label="Hook" style={{gridColumn:'1/-1'}}><input className="input" value={form.hook} onChange={ff('hook')} placeholder="Hook / headline..."/></F>
          <F label="Keyword"><input className="input" value={form.keyword} onChange={ff('keyword')}/></F>
        </div>
        <F label="Body" style={{marginTop:12}}><textarea className="textarea" rows={3} value={form.body} onChange={ff('body')}/></F>
      </Modal>
      {selC&&(
        <Modal title={`CONTENT — ${(selC.title||'').slice(0,40)}`} isOpen={true} onClose={()=>setSelC(null)} size="lg">
          <div style={{display:'flex',gap:8,marginBottom:14,alignItems:'center',flexWrap:'wrap'}}>
            <StatusBadge status={selC.status}/><span className="badge" style={{background:`${PC[selC.platform]||C.muted}20`,color:PC[selC.platform]||C.muted}}>{selC.platform}</span>
            <span style={{marginLeft:'auto',fontSize:11,color:C.muted}}>{fmtDate(selC.scheduledDate)}</span>
            <button className="btn btn-sm" onClick={()=>{setForm({...selC});setSelC(null);setEditOpen(true);}}><Ic n="edit" s={12}/>EDIT</button>
          </div>
          {selC.hook&&<div style={{background:C.s2,padding:12,borderRadius:2,borderLeft:`3px solid ${C.gold}`,marginBottom:12,fontSize:13,color:C.gold,fontStyle:'italic'}}>"{selC.hook}"</div>}
          <div style={{fontSize:12,color:C.text2,lineHeight:1.6,marginBottom:16,whiteSpace:'pre-wrap'}}>{selC.body||'No content body yet.'}</div>
          {selC.status==='Published'&&(
            <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:8,marginBottom:16}}>
              {[['VIEWS',selC.views,C.gold],['REACTIONS',selC.reactions,C.green],['COMMENTS',selC.comments,C.blue],['DMs',selC.dmFromPost,C.purple]].map(([k,v,c])=>(
                <div key={k} className="card" style={{padding:10,textAlign:'center'}}><div style={{fontSize:8,color:C.muted,fontFamily:'JetBrains Mono',marginBottom:3}}>{k}</div><div className="mono" style={{fontSize:18,color:c,fontWeight:700}}>{v||0}</div></div>
              ))}
            </div>
          )}
          <div style={{display:'flex',gap:6,flexWrap:'wrap'}}>
            {FLOW.map(s=><button key={s} className={`btn btn-sm ${selC.status===s?'btn-gold':''}`} onClick={()=>{updateContent(selC.id,{status:s});setSelC(prev=>({...prev,status:s}));}}>{s.toUpperCase()}</button>)}
          </div>
        </Modal>
      )}
      {confirm&&<Confirm msg="Delete this content?" onYes={()=>{deleteContent(confirm);setConfirm(null);}} onNo={()=>setConfirm(null)}/>}
      <Modal title="EDIT CONTENT" isOpen={editOpen} onClose={()=>setEditOpen(false)} size="lg"
        onConfirm={()=>{updateContent(form.id,form);setEditOpen(false);}} confirmLabel="SAVE">
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
          <F label="Title" style={{gridColumn:'1/-1'}}><input className="input" value={form.title} onChange={ff('title')}/></F>
          <F label="Type"><select className="select" value={form.type} onChange={ff('type')}>{['LinkedIn Post','YouTube Video','Instagram Reel','Blog Post','Twitter/X Thread','Email Newsletter','Podcast Episode'].map(t=><option key={t}>{t}</option>)}</select></F>
          <F label="Platform"><select className="select" value={form.platform} onChange={ff('platform')}>{Object.keys({LinkedIn:1,YouTube:1,Instagram:1,'Twitter/X':1,Blog:1,'Email Newsletter':1,Podcast:1}).map(p=><option key={p}>{p}</option>)}</select></F>
          <F label="Status"><select className="select" value={form.status} onChange={ff('status')}>{['Idea','Draft','Review','Scheduled','Published','Archived'].map(s=><option key={s}>{s}</option>)}</select></F>
          <F label="Scheduled Date"><input className="input" type="date" value={form.scheduledDate} onChange={ff('scheduledDate')}/></F>
          <F label="Hook" style={{gridColumn:'1/-1'}}><input className="input" value={form.hook} onChange={ff('hook')}/></F>
          <F label="Keyword"><input className="input" value={form.keyword} onChange={ff('keyword')}/></F>
          {form.status==='Published'&&<>
            <F label="Views"><input className="input" type="number" value={form.views||0} onChange={ff('views')}/></F>
            <F label="Reactions"><input className="input" type="number" value={form.reactions||0} onChange={ff('reactions')}/></F>
            <F label="Comments"><input className="input" type="number" value={form.comments||0} onChange={ff('comments')}/></F>
            <F label="DMs from Post"><input className="input" type="number" value={form.dmFromPost||0} onChange={ff('dmFromPost')}/></F>
          </>}
        </div>
        <F label="Body" style={{marginTop:12}}><textarea className="textarea" rows={4} value={form.body} onChange={ff('body')}/></F>
      </Modal>
    </div>
  );
}

function TeamSection() {
  const {team,tasks,addTeamMember,updateTeamMember,deleteTeamMember,updateTask,deleteTask,addTask}=useApp();
  const [innerTab,setInnerTab]=useState('board');
  const [addMemberOpen,setAddMemberOpen]=useState(false);
  const [editMember,setEditMember]=useState(null);
  const [confirmMember,setConfirmMember]=useState(null);
  const [addTaskOpen,setAddTaskOpen]=useState(false);
  const [editTask,setEditTask]=useState(null);
  const [confirm,setConfirm]=useState(null);
  const [mf,setMf]=useState({name:'',role:'',email:'',country:'India',contractType:'Contractor',rate:'',skills:'',startDate:today(),status:'Active'});
  const [tf,setTf]=useState({title:'',description:'',type:'Delivery',assigneeId:'',priority:'MEDIUM',dueDate:'',status:'TO DO',estimatedHours:''});
  const mmf=k=>e=>setMf(p=>({...p,[k]:e.target.value}));
  const ttf=k=>e=>setTf(p=>({...p,[k]:e.target.value}));
  const STATUSES=['BACKLOG','TO DO','IN PROGRESS','REVIEW','DONE'];
  const PC={HIGH:C.red,MEDIUM:C.amber,LOW:C.green};

  const MemberModal=({member,onClose,onSave})=>{
    const [f,setF]=useState(member?{...member,skills:(member.skills||[]).join(', ')}:{name:'',role:'',email:'',country:'India',contractType:'Contractor',rate:'',skills:'',startDate:today(),status:'Active'});
    const ff=k=>e=>setF(p=>({...p,[k]:e.target.value}));
    return (
      <Modal title={member?'EDIT MEMBER':'ADD MEMBER'} isOpen={true} onClose={onClose}
        onConfirm={()=>onSave({...f,skills:f.skills.split(',').map(s=>s.trim()).filter(Boolean),id:member?.id||uid()})} confirmLabel={member?'SAVE':'ADD MEMBER'}>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
          <F label="Full Name"><input className="input" value={f.name} onChange={ff('name')}/></F>
          <F label="Role"><input className="input" value={f.role} onChange={ff('role')} placeholder="VA, Developer..."/></F>
          <F label="Email"><input className="input" value={f.email} onChange={ff('email')}/></F>
          <F label="Country"><input className="input" value={f.country} onChange={ff('country')}/></F>
          <F label="Contract Type"><select className="select" value={f.contractType} onChange={ff('contractType')}><option>Contractor</option><option>Full-time</option><option>Part-time</option><option>Owner</option></select></F>
          <F label="Rate"><input className="input" value={f.rate} onChange={ff('rate')} placeholder="$/hr or $/mo"/></F>
          <F label="Status"><select className="select" value={f.status} onChange={ff('status')}><option>Active</option><option>Paused</option><option>Inactive</option></select></F>
          <F label="Skills (comma-separated)" style={{gridColumn:'1/-1'}}><input className="input" value={f.skills} onChange={ff('skills')} placeholder="Sales, Delivery, Copywriting..."/></F>
        </div>
      </Modal>
    );
  };

  const TaskModal=({task,onClose,onSave})=>{
    const [f,setF]=useState(task?{...task}:{title:'',description:'',type:'Delivery',assigneeId:'',priority:'MEDIUM',dueDate:'',status:'TO DO',estimatedHours:''});
    const ff=k=>e=>setF(p=>({...p,[k]:e.target.value}));
    return (
      <Modal title={task?'EDIT TASK':'ADD TASK'} isOpen={true} onClose={onClose}
        onConfirm={()=>onSave({...f,id:task?.id||uid()})} confirmLabel={task?'SAVE':'ADD TASK'}>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
          <F label="Task Title" style={{gridColumn:'1/-1'}}><input className="input" value={f.title} onChange={ff('title')} placeholder="Deliver missed call setup..."/></F>
          <F label="Type"><select className="select" value={f.type} onChange={ff('type')}>{['Delivery','Sales','Operations','Marketing','Admin'].map(t=><option key={t}>{t}</option>)}</select></F>
          <F label="Priority"><select className="select" value={f.priority} onChange={ff('priority')}><option>HIGH</option><option>MEDIUM</option><option>LOW</option></select></F>
          <F label="Assignee"><select className="select" value={f.assigneeId} onChange={ff('assigneeId')}><option value="">Select...</option>{team.map(m=><option key={m.id} value={m.id}>{m.name}</option>)}</select></F>
          <F label="Due Date"><input className="input" type="date" value={f.dueDate} onChange={ff('dueDate')}/></F>
          <F label="Est. Hours"><input className="input" type="number" value={f.estimatedHours} onChange={ff('estimatedHours')}/></F>
          <F label="Status"><select className="select" value={f.status} onChange={ff('status')}>{STATUSES.map(s=><option key={s}>{s}</option>)}</select></F>
        </div>
        <F label="Description" style={{marginTop:12}}><textarea className="textarea" rows={2} value={f.description} onChange={ff('description')}/></F>
      </Modal>
    );
  };
  return (
    <div style={{padding:24,overflowY:'auto',height:'100%'}} className="fade-in">
      <SH title="TEAM & TASK MANAGEMENT">
        <button className="btn btn-sm" onClick={()=>setAddMemberOpen(true)}><Ic n="user" s={13}/>ADD MEMBER</button>
        <button className="btn btn-gold" onClick={()=>setAddTaskOpen(true)}><Ic n="plus" s={13}/>ADD TASK</button>
      </SH>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))',gap:12,marginBottom:24}}>
        {team.map(m=>{const mt=tasks.filter(t=>t.assigneeId===m.id);return(
          <div key={m.id} className="card" style={{padding:14}}>
            <div style={{display:'flex',justifyContent:'space-between',marginBottom:8}}><div><div style={{fontWeight:700,fontSize:14}}>{m.name}</div><div style={{fontSize:11,color:C.muted,marginTop:2}}>{m.role}</div></div><StatusBadge status={m.status}/></div>
            <div style={{display:'flex',gap:12,fontSize:10,color:C.muted,fontFamily:'JetBrains Mono',marginBottom:10}}>
              <span>DONE: <span style={{color:C.green}}>{mt.filter(t=>t.status==='DONE').length}</span></span>
              <span>ACTIVE: <span style={{color:C.amber}}>{mt.filter(t=>t.status==='IN PROGRESS').length}</span></span>
              <span>TOTAL: {mt.length}</span>
            </div>
            <div style={{display:'flex',gap:6}}>
              <button className="btn btn-sm" onClick={()=>setEditMember(m)}><Ic n="edit" s={11}/>EDIT</button>
              <button className="btn btn-sm btn-danger" onClick={()=>setConfirmMember(m.id)}><Ic n="trash" s={11}/></button>
            </div>
          </div>
        );})}
        {team.length===0&&<div className="card" style={{padding:20,fontSize:11,color:C.muted}}>No team members yet</div>}
      </div>
      <Tabs tabs={[['board','KANBAN'],['list','LIST'],['by-person','BY PERSON']]} active={innerTab} onChange={setInnerTab}/>
      {innerTab==='board'&&(
        <div style={{overflowX:'auto'}}>
          <div style={{display:'flex',gap:10,minWidth:'max-content'}}>
            {STATUSES.map(status=>{
              const ct=tasks.filter(t=>t.status===status);
              return (
                <div key={status} style={{minWidth:210,maxWidth:210,background:C.s1,border:`1px solid ${C.border}`,borderTop:`2px solid ${C.gold}`,borderRadius:2}}>
                  <div style={{padding:'10px 12px',borderBottom:`1px solid ${C.border}`,display:'flex',justifyContent:'space-between'}}>
                    <span className="head" style={{fontSize:9,letterSpacing:'.1em'}}>{status}</span>
                    <span className="mono" style={{fontSize:9,color:C.muted}}>{ct.length}</span>
                  </div>
                  <div style={{padding:'8px 0',maxHeight:400,overflowY:'auto'}}>
                    {ct.map(task=>(
                      <div key={task.id} style={{background:C.s2,margin:'0 8px 8px',borderRadius:2,padding:10,borderLeft:`3px solid ${PC[task.priority]||C.muted}`,borderRight:`1px solid ${C.border}`,borderTop:`1px solid ${C.border}`,borderBottom:`1px solid ${C.border}`}}>
                        <div style={{fontSize:12,fontWeight:600,marginBottom:4}}>{task.title}</div>
                        <div style={{display:'flex',justifyContent:'space-between',fontSize:10,marginBottom:6}}>
                          <span className="badge" style={{background:`${PC[task.priority]}20`,color:PC[task.priority],fontSize:8}}>{task.priority}</span>
                          <span style={{color:C.muted,fontFamily:'JetBrains Mono'}}>{task.dueDate?fmtShort(task.dueDate):'—'}</span>
                        </div>
                        <div style={{display:'flex',gap:3,flexWrap:'wrap'}}>
                          {STATUSES.filter(s=>s!==status).slice(0,2).map(s=><button key={s} className="btn btn-sm" style={{padding:'2px 5px',fontSize:8}} onClick={()=>updateTask(task.id,{status:s})}>{s.slice(0,4)}</button>)}
                          <button className="btn btn-sm" style={{padding:'2px 5px',fontSize:8}} onClick={()=>setEditTask(task)}><Ic n="edit" s={9}/></button>
                          <button className="btn btn-sm btn-danger" style={{padding:'2px 5px',fontSize:8}} onClick={()=>setConfirm(task.id)}><Ic n="trash" s={10}/></button>
                        </div>
                      </div>
                    ))}
                    {ct.length===0&&<div style={{padding:'16px 12px',textAlign:'center',fontSize:10,color:C.muted}}>Empty</div>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
      {innerTab==='list'&&(
        <VirtualTable height={420} columns={[
          {key:'title',label:'TASK',w:220,render:r=><span style={{fontSize:12,fontWeight:600}}>{r.title}</span>},
          {key:'type',label:'TYPE',w:100,render:r=><span style={{fontSize:10,color:C.muted}}>{r.type}</span>},
          {key:'priority',label:'PRI',w:80,render:r=><span className="badge" style={{background:`${PC[r.priority]}20`,color:PC[r.priority],fontSize:9}}>{r.priority}</span>},
          {key:'status',label:'STATUS',w:120,render:r=><StatusBadge status={r.status}/>},
          {key:'dueDate',label:'DUE',w:90,render:r=><span className="mono" style={{fontSize:10,color:daysSince(r.dueDate)>0&&r.status!=='DONE'?C.red:C.muted}}>{fmtShort(r.dueDate)}</span>},
        ]} data={tasks} actions={r=>(
          <div style={{display:'flex',gap:4}}>
            <button className="btn btn-sm" style={{padding:'2px 5px'}} onClick={()=>setEditTask(r)}><Ic n="edit" s={11}/></button>
            <button className="btn btn-sm btn-danger" style={{padding:'2px 5px'}} onClick={()=>setConfirm(r.id)}><Ic n="trash" s={12}/></button>
          </div>
        )}/>
      )}
      {innerTab==='by-person'&&(
        <div>{team.map(m=>{const mt=tasks.filter(t=>t.assigneeId===m.id);return(
          <div key={m.id} style={{marginBottom:20}}>
            <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:10}}>
              <div style={{width:28,height:28,background:C.gold,borderRadius:2,display:'flex',alignItems:'center',justifyContent:'center',color:C.bg,fontWeight:700,fontSize:11}}>{(m.name||'?')[0]}</div>
              <span style={{fontWeight:600}}>{m.name}</span><span style={{fontSize:11,color:C.muted}}>— {m.role}</span>
              <span className="mono" style={{fontSize:10,color:C.muted,marginLeft:'auto'}}>{mt.length} tasks</span>
            </div>
            {mt.length===0?<div style={{fontSize:11,color:C.muted,paddingLeft:36}}>No tasks</div>:mt.map(t=>(
              <div key={t.id} className="tr" style={{padding:'7px 0 7px 36px',display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                <div><div style={{fontSize:12}}>{t.title}</div><div style={{fontSize:10,color:C.muted}}>{t.type}</div></div>
                <div style={{display:'flex',gap:6}}><StatusBadge status={t.status} small/><span className="badge" style={{background:`${PC[t.priority]}20`,color:PC[t.priority],fontSize:9}}>{t.priority}</span></div>
              </div>
            ))}
          </div>
        );})}</div>
      )}
      {addMemberOpen&&<MemberModal member={null} onClose={()=>setAddMemberOpen(false)} onSave={m=>{addTeamMember(m);setAddMemberOpen(false);}}/>}
      {editMember&&<MemberModal member={editMember} onClose={()=>setEditMember(null)} onSave={m=>{updateTeamMember(m.id,m);setEditMember(null);}}/>}
      {confirmMember&&<Confirm msg="Delete this team member?" onYes={()=>{deleteTeamMember(confirmMember);setConfirmMember(null);}} onNo={()=>setConfirmMember(null)}/>}
      {addTaskOpen&&<TaskModal task={null} onClose={()=>setAddTaskOpen(false)} onSave={t=>{addTask(t);setAddTaskOpen(false);}}/>}
      {editTask&&<TaskModal task={editTask} onClose={()=>setEditTask(null)} onSave={t=>{updateTask(t.id,t);setEditTask(null);}}/>}
      {confirm&&<Confirm msg="Delete this task?" onYes={()=>{deleteTask(confirm);setConfirm(null);}} onNo={()=>setConfirm(null)}/>}
    </div>
  );
}
// ══════════════════════════════════════════════════════════
// F: NEW PREMIUM FEATURES
// ══════════════════════════════════════════════════════════

// ── PROPOSAL BUILDER ──
function ProposalSection() {
  const {proposals,addProposal,updateProposal,deleteProposal,clients,toast}=useApp();
  const [addOpen,setAddOpen]=useState(false);
  const [editOpen,setEditOpen]=useState(false);
  const [sel,setSel]=useState(null);
  const [confirm,setConfirm]=useState(null);
  const blank={clientName:'',niche:'Dental',status:'Draft',createdDate:today(),sentDate:'',value:0,setupFee:997,mrr:0,services:[],roiProjected:'',painPoint:'',solution:'',guarantee:'30-day money-back if we don\'t deliver results',notes:''};
  const [form,setForm]=useState(blank);
  const ff=k=>e=>setForm(p=>({...p,[k]:e.target.value}));

  const TEMPLATES={
    Dental:{painPoint:'Your practice is losing 30-40% of new patient calls every month — most going to voicemail and never calling back. That\'s $2,000-$5,000/mo in lost revenue.',solution:'We deploy an AI voice agent that answers every missed call within 60 seconds, qualifies the patient, and books them directly into your calendar 24/7.',roiProjected:'Based on your current call volume, we project 15-25 recovered appointments per month = $4,500-$7,500 in new patient revenue.',guarantee:'If we don\'t recover at least 10 missed appointments in your first 30 days, we refund your setup fee — no questions asked.'},
    MedSpa:{painPoint:'High-ticket MedSpa leads — Botox, filler, laser — go cold in under 2 hours. Your front desk can\'t follow up fast enough, and competitors are closing while you\'re playing catch-up.',solution:'AI booking assistant that responds to every lead in under 60 seconds, qualifies them, and books consultations automatically — even at 2AM.',roiProjected:'Projecting 20-35% increase in consultation bookings from your existing lead flow. At your average ticket, that\'s an additional $6,000-$12,000/mo.',guarantee:'30-day results guarantee. If your bookings don\'t increase measurably, you pay nothing for month two.'},
    HVAC:{painPoint:'Every missed after-hours emergency call is a $400-$1,200 job walking to your competitor. During peak season, you\'re losing 8-15 calls per week.',solution:'24/7 AI call handler that captures emergency jobs, collects details, and dispatches your on-call team — or schedules for next available slot.',roiProjected:'Capturing just 4 emergency jobs per week at $600 average = $9,600/mo in previously lost revenue.',guarantee:'We track every recovered call. If we don\'t capture at least 15 after-hours leads in 30 days, first month is free.'},
  };

  const applyTemplate=niche=>{const t=TEMPLATES[niche];if(t)setForm(p=>({...p,...t,niche}));};

  const generateHTML=p=>{
    return `
<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Aurexion Proposal — ${p.clientName}</title>
<style>body{font-family:'Segoe UI',sans-serif;background:#070707;color:#EEECEA;margin:0;padding:40px;max-width:800px;margin:0 auto;}
h1{color:#C9A84C;font-size:32px;margin-bottom:4px;font-family:monospace;}
.sub{color:#808078;font-size:14px;margin-bottom:40px;font-family:monospace;}
.section{margin-bottom:32px;padding:24px;background:#0D0D0D;border:1px solid #202020;border-left:3px solid #C9A84C;border-radius:2px;}
.section h2{color:#C9A84C;font-size:13px;letter-spacing:.15em;text-transform:uppercase;margin-bottom:16px;font-family:monospace;}
p{color:#D4D4CC;line-height:1.7;font-size:14px;}
.price-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:16px;}
.price-card{background:#131313;border:1px solid #202020;padding:16px;border-radius:2px;text-align:center;}
.price-num{font-size:28px;color:#C9A84C;font-family:monospace;font-weight:700;}
.label{font-size:10px;color:#808078;font-family:monospace;letter-spacing:.1em;text-transform:uppercase;margin-bottom:6px;}
.services{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;}
.tag{background:rgba(201,168,76,.15);color:#C9A84C;padding:4px 12px;border-radius:2px;font-size:11px;font-family:monospace;}
.cta{background:#C9A84C;color:#070707;padding:16px 32px;font-size:14px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;border:none;border-radius:2px;cursor:pointer;font-family:monospace;display:block;text-align:center;margin-top:32px;text-decoration:none;}
.guarantee{background:rgba(74,140,92,.1);border:1px solid rgba(74,140,92,.3);padding:16px;border-radius:2px;color:#4A8C5C;}
</style></head><body>
<h1>AUREXION</h1><div class="sub">AI AUTOMATION PROPOSAL — ${p.clientName?.toUpperCase()}</div>
<div class="section"><h2>The Problem</h2><p>${p.painPoint||'Custom pain point for this client.'}</p></div>
<div class="section"><h2>Our Solution</h2><p>${p.solution||'Our AI automation solution.'}</p></div>
<div class="section"><h2>Projected ROI</h2><p>${p.roiProjected||'ROI projection for this client.'}</p></div>
<div class="section"><h2>Investment</h2>
<div class="price-grid">
<div class="price-card"><div class="label">Setup Fee (One-Time)</div><div class="price-num">$${p.setupFee||997}</div></div>
<div class="price-card"><div class="label">Monthly Retainer</div><div class="price-num">$${p.mrr||0}<span style="font-size:14px;color:#808078">/mo</span></div></div>
</div>
<div class="services" style="margin-top:20px;">${(p.services||[]).map(s=>`<div class="tag">${s}</div>`).join('')}</div>
</div>
<div class="section"><h2>Our Guarantee</h2><div class="guarantee"><p>${p.guarantee||'Results guarantee.'}</p></div></div>
${p.notes?`<div class="section"><h2>Additional Notes</h2><p>${p.notes}</p></div>`:''}
<a class="cta" href="mailto:zex@aurexion.com?subject=Ready to Move Forward — ${encodeURIComponent(p.clientName)}">I'M READY TO GET STARTED</a>
</body></html>`;
  };

  const downloadProposal=p=>{
    const blob=new Blob([generateHTML(p)],{type:'text/html'});
    const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`aurexion_proposal_${(p.clientName||'client').replace(/\s+/g,'_').toLowerCase()}.html`;a.click();
    toast('Proposal downloaded as HTML','success');
  };

  return (
    <div style={{padding:24,overflowY:'auto',height:'100%'}} className="fade-in">
      <SH title="PROPOSAL BUILDER">
        <button className="btn btn-gold" onClick={()=>{setForm(blank);setAddOpen(true);}}><Ic n="plus" s={13}/>NEW PROPOSAL</button>
      </SH>
      <div style={{display:'flex',gap:10,marginBottom:20}}>
        {[['TOTAL',proposals.length],['DRAFT',proposals.filter(p=>p.status==='Draft').length],['SENT',proposals.filter(p=>p.status==='Sent').length],['SIGNED',proposals.filter(p=>p.status==='Signed').length]].map(([l,v])=>(
          <div key={l} className="card card-gold" style={{padding:'10px 14px',flex:1}}><div className="section-label" style={{fontSize:8,marginBottom:3}}>{l}</div><div className="mono" style={{fontSize:20,color:C.gold,fontWeight:700}}>{v}</div></div>
        ))}
      </div>
      {proposals.length===0?<div className="empty-state"><Ic n="fileText" s={40} c={C.muted}/><div style={{fontSize:14,color:C.muted}}>No proposals yet</div><div style={{fontSize:11,color:C.muted}}>Build custom proposals in minutes</div><button className="btn btn-gold" style={{marginTop:12}} onClick={()=>{setForm(blank);setAddOpen(true);}}>CREATE FIRST PROPOSAL</button></div>:(
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(360px,1fr))',gap:14}}>
          {proposals.map(p=>(
            <div key={p.id} className="client-card card">
              <div style={{display:'flex',justifyContent:'space-between',marginBottom:8}}>
                <div><div style={{fontWeight:700,fontSize:15}}>{p.clientName||'Unnamed'}</div><NicheBadge niche={p.niche}/></div>
                <StatusBadge status={p.status}/>
              </div>
              <div style={{display:'flex',gap:16,marginBottom:10}}>
                <div><div className="label" style={{fontSize:8}}>SETUP FEE</div><div className="mono" style={{fontSize:16,color:C.gold}}>{fmt$(p.setupFee)}</div></div>
                <div><div className="label" style={{fontSize:8}}>MRR</div><div className="mono" style={{fontSize:16,color:C.gold}}>{fmt$(p.mrr)}/mo</div></div>
              </div>
              <div style={{display:'flex',gap:4,flexWrap:'wrap',marginBottom:10}}>{(p.services||[]).map(s=><span key={s} className="badge" style={{background:`${C.blue}20`,color:C.blue,fontSize:9}}>{s}</span>)}</div>
              <div style={{display:'flex',gap:6}}>
                <button className="btn btn-sm" onClick={()=>setSel(p)}><Ic n="eye" s={12}/>VIEW</button>
                <button className="btn btn-sm" onClick={()=>{setForm({...p});setEditOpen(true);}}><Ic n="edit" s={12}/>EDIT</button>
                <button className="btn btn-sm btn-gold" onClick={()=>downloadProposal(p)}><Ic n="download" s={12}/>DOWNLOAD</button>
                {p.status==='Draft'&&<button className="btn btn-sm" onClick={()=>updateProposal(p.id,{status:'Sent',sentDate:today()})}>MARK SENT</button>}
                {p.status==='Sent'&&<button className="btn btn-sm" style={{borderColor:C.green,color:C.green}} onClick={()=>updateProposal(p.id,{status:'Signed'})}>MARK SIGNED</button>}
                <button className="btn btn-sm btn-danger" style={{marginLeft:'auto'}} onClick={()=>setConfirm(p.id)}><Ic n="trash" s={12}/></button>
              </div>
            </div>
          ))}
        </div>
      )}
      <Modal title="NEW PROPOSAL" isOpen={addOpen} onClose={()=>setAddOpen(false)} size="lg" onConfirm={()=>{addProposal(form);setAddOpen(false);}} confirmLabel="CREATE PROPOSAL">
        <div style={{marginBottom:16}}>
          <div className="label" style={{marginBottom:8}}>QUICK FILL FROM TEMPLATE</div>
          <div style={{display:'flex',gap:6}}>
            {['Dental','MedSpa','HVAC'].map(n=><button key={n} className="btn btn-sm" onClick={()=>applyTemplate(n)}>{n} TEMPLATE</button>)}
          </div>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
          <F label="Client Name"><input className="input" value={form.clientName} onChange={ff('clientName')}/></F>
          <F label="Niche"><select className="select" value={form.niche} onChange={e=>{ff('niche')(e);}}>{NICHES.map(n=><option key={n}>{n}</option>)}</select></F>
          <F label="Setup Fee ($)"><input className="input" type="number" value={form.setupFee} onChange={ff('setupFee')}/></F>
          <F label="Monthly Retainer ($)"><input className="input" type="number" value={form.mrr} onChange={ff('mrr')}/></F>
          <F label="Status"><select className="select" value={form.status} onChange={ff('status')}><option>Draft</option><option>Sent</option><option>Signed</option><option>Lost</option></select></F>
          <F label="Sent Date"><input className="input" type="date" value={form.sentDate} onChange={ff('sentDate')}/></F>
        </div>
        <div style={{display:'flex',gap:4,flexWrap:'wrap',margin:'12px 0 4px'}}>
          <div className="label" style={{width:'100%'}}>SERVICES INCLUDED</div>
          {SERVICE_TYPES.map(s=><button key={s} className={`btn btn-sm ${(form.services||[]).includes(s)?'btn-gold':''}`} onClick={()=>{const sv=(form.services||[]).includes(s)?(form.services||[]).filter(x=>x!==s):[...(form.services||[]),s];setForm(p=>({...p,services:sv}));}}>{s}</button>)}
        </div>
        <F label="Pain Point (their problem)" style={{marginTop:12}}><textarea className="textarea" rows={3} value={form.painPoint} onChange={ff('painPoint')}/></F>
        <F label="Solution (what you deliver)" style={{marginTop:8}}><textarea className="textarea" rows={3} value={form.solution} onChange={ff('solution')}/></F>
        <F label="ROI Projection" style={{marginTop:8}}><textarea className="textarea" rows={2} value={form.roiProjected} onChange={ff('roiProjected')}/></F>
        <F label="Guarantee" style={{marginTop:8}}><textarea className="textarea" rows={2} value={form.guarantee} onChange={ff('guarantee')}/></F>
        <F label="Notes" style={{marginTop:8}}><textarea className="textarea" rows={2} value={form.notes} onChange={ff('notes')}/></F>
      </Modal>
      {sel&&(
        <Modal title={`PROPOSAL — ${sel.clientName}`} isOpen={true} onClose={()=>setSel(null)} size="lg">
          <div style={{background:C.s2,padding:20,borderRadius:2,marginBottom:16}}>
            <div style={{fontSize:13,color:C.gold,fontFamily:'JetBrains Mono',letterSpacing:'.1em',marginBottom:16}}>PAIN POINT</div>
            <div style={{fontSize:12,color:C.text2,lineHeight:1.6,marginBottom:16}}>{sel.painPoint||'—'}</div>
            <div style={{fontSize:13,color:C.gold,fontFamily:'JetBrains Mono',letterSpacing:'.1em',marginBottom:8}}>SOLUTION</div>
            <div style={{fontSize:12,color:C.text2,lineHeight:1.6,marginBottom:16}}>{sel.solution||'—'}</div>
            <div style={{fontSize:13,color:C.green,fontFamily:'JetBrains Mono',letterSpacing:'.1em',marginBottom:8}}>PROJECTED ROI</div>
            <div style={{fontSize:12,color:C.text2,lineHeight:1.6}}>{sel.roiProjected||'—'}</div>
          </div>
          <div style={{display:'flex',gap:12,marginBottom:16}}>
            <div className="card" style={{padding:16,flex:1,textAlign:'center'}}><div className="label">SETUP FEE</div><div className="mono" style={{fontSize:24,color:C.gold,fontWeight:700}}>{fmt$(sel.setupFee)}</div></div>
            <div className="card" style={{padding:16,flex:1,textAlign:'center'}}><div className="label">MONTHLY</div><div className="mono" style={{fontSize:24,color:C.gold,fontWeight:700}}>{fmt$(sel.mrr)}/mo</div></div>
          </div>
          <div style={{display:'flex',gap:8}}>
            <button className="btn btn-gold" onClick={()=>downloadProposal(sel)} style={{flex:1,justifyContent:'center'}}><Ic n="download" s={14}/>DOWNLOAD HTML</button>
            <button className="btn btn-sm" onClick={()=>{setForm({...sel});setSel(null);setEditOpen(true);}}><Ic n="edit" s={12}/>EDIT</button>
          </div>
        </Modal>
      )}
      {confirm&&<Confirm msg="Delete this proposal?" onYes={()=>{deleteProposal(confirm);setConfirm(null);}} onNo={()=>setConfirm(null)}/>}
      <Modal title="EDIT PROPOSAL" isOpen={editOpen} onClose={()=>setEditOpen(false)} size="lg"
        onConfirm={()=>{updateProposal(form.id,form);setEditOpen(false);toast('Proposal saved','success');}} confirmLabel="SAVE PROPOSAL">
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
          <F label="Client Name"><input className="input" value={form.clientName||''} onChange={ff('clientName')}/></F>
          <F label="Niche"><select className="select" value={form.niche||'Dental'} onChange={ff('niche')}>{NICHES.map(n=><option key={n}>{n}</option>)}</select></F>
          <F label="Setup Fee ($)"><input className="input" type="number" value={form.setupFee||0} onChange={ff('setupFee')}/></F>
          <F label="Monthly Retainer ($)"><input className="input" type="number" value={form.mrr||0} onChange={ff('mrr')}/></F>
          <F label="Status"><select className="select" value={form.status||'Draft'} onChange={ff('status')}><option>Draft</option><option>Sent</option><option>Signed</option><option>Lost</option></select></F>
          <F label="Sent Date"><input className="input" type="date" value={form.sentDate||''} onChange={ff('sentDate')}/></F>
        </div>
        <div style={{display:'flex',gap:4,flexWrap:'wrap',margin:'12px 0 4px'}}>
          <div className="label" style={{width:'100%'}}>SERVICES INCLUDED</div>
          {SERVICE_TYPES.map(s=><button key={s} className={`btn btn-sm ${(form.services||[]).includes(s)?'btn-gold':''}`} onClick={()=>{const sv=(form.services||[]).includes(s)?(form.services||[]).filter(x=>x!==s):[...(form.services||[]),s];setForm(p=>({...p,services:sv}));}}>{s}</button>)}
        </div>
        <F label="Pain Point" style={{marginTop:12}}><textarea className="textarea" rows={2} value={form.painPoint||''} onChange={ff('painPoint')}/></F>
        <F label="Solution" style={{marginTop:8}}><textarea className="textarea" rows={2} value={form.solution||''} onChange={ff('solution')}/></F>
        <F label="ROI Projection" style={{marginTop:8}}><textarea className="textarea" rows={2} value={form.roiProjected||''} onChange={ff('roiProjected')}/></F>
        <F label="Guarantee" style={{marginTop:8}}><textarea className="textarea" rows={2} value={form.guarantee||''} onChange={ff('guarantee')}/></F>
        <F label="Notes" style={{marginTop:8}}><textarea className="textarea" rows={2} value={form.notes||''} onChange={ff('notes')}/></F>
      </Modal>
    </div>
  );
}

// ── ONBOARDING CHECKLIST ──
function OnboardingSection() {
  const {onboardings,addOnboarding,updateOnboarding,deleteOnboarding,clients,toast}=useApp();
  const [addOpen,setAddOpen]=useState(false);
  const [sel,setSel]=useState(null);
  const [confirmOb,setConfirmOb]=useState(null);
  const [newTask,setNewTask]=useState('');
  const [form,setForm]=useState({clientId:'',clientName:'',niche:'Dental',startDate:today(),targetDeliveryDate:'',status:'Active',checklist:[]});

  const DEFAULT_CHECKLIST=[
    {id:'ob1',task:'Send welcome email with portal access',done:false,category:'Day 1'},
    {id:'ob2',task:'Collect GHL access credentials',done:false,category:'Day 1'},
    {id:'ob3',task:'Set up GHL sub-account',done:false,category:'Day 1'},
    {id:'ob4',task:'Import client contact list',done:false,category:'Day 2'},
    {id:'ob5',task:'Configure missed call workflow',done:false,category:'Day 2'},
    {id:'ob6',task:'Test missed call trigger end-to-end',done:false,category:'Day 3'},
    {id:'ob7',task:'Set up review request sequence',done:false,category:'Day 3'},
    {id:'ob8',task:'Configure voice agent (Vapi)',done:false,category:'Day 4'},
    {id:'ob9',task:'Test voice agent with client',done:false,category:'Day 5'},
    {id:'ob10',task:'Record first week of metrics baseline',done:false,category:'Day 7'},
    {id:'ob11',task:'Send Week 1 performance update',done:false,category:'Day 7'},
    {id:'ob12',task:'Collect client feedback & adjust',done:false,category:'Day 10'},
    {id:'ob13',task:'Confirm invoice payment',done:false,category:'Week 2'},
    {id:'ob14',task:'Send onboarding complete confirmation',done:false,category:'Week 2'},
  ];

  const toggleCheck=(ob,taskId)=>{
    const updated={...ob,checklist:ob.checklist.map(t=>t.id===taskId?{...t,done:!t.done}:t)};
    updateOnboarding(ob.id,updated);
    if(sel&&sel.id===ob.id) setSel(updated);
  };

  const removeTask=(ob,taskId)=>{
    const updated={...ob,checklist:ob.checklist.filter(t=>t.id!==taskId)};
    updateOnboarding(ob.id,updated);
    if(sel&&sel.id===ob.id) setSel(updated);
  };

  const addCustomTask=(ob)=>{
    if(!newTask.trim()) return;
    const updated={...ob,checklist:[...ob.checklist,{id:uid(),task:newTask.trim(),done:false,category:'Custom'}]};
    updateOnboarding(ob.id,updated);
    if(sel&&sel.id===ob.id) setSel(updated);
    setNewTask('');
  };

  const getPct=ob=>ob.checklist.length>0?Math.round((ob.checklist.filter(t=>t.done).length/ob.checklist.length)*100):0;

  return (
    <div style={{padding:24,overflowY:'auto',height:'100%'}} className="fade-in">
      <SH title="CLIENT ONBOARDING TRACKER">
        <button className="btn btn-gold" onClick={()=>{setForm({clientId:'',clientName:'',niche:'Dental',startDate:today(),targetDeliveryDate:'',status:'Active',checklist:DEFAULT_CHECKLIST.map(t=>({...t,id:uid()}))});setAddOpen(true);}}><Ic n="plus" s={13}/>NEW ONBOARDING</button>
      </SH>
      {onboardings.length===0?<div className="empty-state"><Ic n="clipboard" s={40} c={C.muted}/><div style={{fontSize:14,color:C.muted}}>No active onboardings</div><div style={{fontSize:11,color:C.muted}}>Track every step of client delivery — never miss a task</div><button className="btn btn-gold" style={{marginTop:12}} onClick={()=>{setForm({clientId:'',clientName:'',niche:'Dental',startDate:today(),targetDeliveryDate:'',status:'Active',checklist:DEFAULT_CHECKLIST.map(t=>({...t,id:uid()}))});setAddOpen(true);}}>START FIRST ONBOARDING</button></div>:(
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(360px,1fr))',gap:14}}>
          {onboardings.map(ob=>{
            const pct=getPct(ob);
            const done=ob.checklist.filter(t=>t.done).length;
            return (
              <div key={ob.id} className="client-card card" onClick={()=>setSel(ob)}>
                <div style={{display:'flex',justifyContent:'space-between',marginBottom:10}}>
                  <div><div style={{fontWeight:700,fontSize:15,marginBottom:4}}>{ob.clientName}</div><NicheBadge niche={ob.niche}/></div>
                  <div className="mono" style={{fontSize:22,color:pct===100?C.green:C.gold,fontWeight:700}}>{pct}%</div>
                </div>
                <ProgressBar value={pct} color={pct===100?C.green:pct>=60?C.amber:C.gold} style={{marginBottom:8}}/>
                <div style={{display:'flex',justifyContent:'space-between',fontSize:11,color:C.muted,marginBottom:8}}>
                  <span>{done}/{ob.checklist.length} tasks done</span>
                  <span>Started: {fmtShort(ob.startDate)}</span>
                </div>
                {ob.targetDeliveryDate&&<div style={{fontSize:10,color:daysSince(ob.targetDeliveryDate)>0&&pct<100?C.red:C.muted,marginTop:4,fontFamily:'JetBrains Mono',marginBottom:8}}>Target: {fmtDate(ob.targetDeliveryDate)}</div>}
                <div onClick={e=>e.stopPropagation()}>
                  <button className="btn btn-sm btn-danger" style={{padding:'3px 8px'}} onClick={()=>setConfirmOb(ob.id)}><Ic n="trash" s={11}/>DELETE</button>
                </div>
              </div>
            );
          })}
        </div>
      )}
      <Modal title="NEW ONBOARDING" isOpen={addOpen} onClose={()=>setAddOpen(false)} onConfirm={()=>{addOnboarding(form);setAddOpen(false);}} confirmLabel="START ONBOARDING">
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
          <F label="Client Name"><input className="input" value={form.clientName} onChange={e=>setForm(p=>({...p,clientName:e.target.value}))}/></F>
          <F label="Niche"><select className="select" value={form.niche} onChange={e=>setForm(p=>({...p,niche:e.target.value}))}>{NICHES.map(n=><option key={n}>{n}</option>)}</select></F>
          <F label="Start Date"><input className="input" type="date" value={form.startDate} onChange={e=>setForm(p=>({...p,startDate:e.target.value}))}/></F>
          <F label="Target Delivery Date"><input className="input" type="date" value={form.targetDeliveryDate} onChange={e=>setForm(p=>({...p,targetDeliveryDate:e.target.value}))}/></F>
        </div>
        <div style={{marginTop:14,fontSize:11,color:C.muted}}>Will create {DEFAULT_CHECKLIST.length}-step default onboarding checklist. Customize after creating.</div>
      </Modal>
      {sel&&(
        <Modal title={`ONBOARDING — ${sel.clientName}`} isOpen={true} onClose={()=>setSel(null)} size="lg">
          <div style={{marginBottom:16}}>
            <ProgressBar value={getPct(sel)} label={`${sel.checklist.filter(t=>t.done).length}/${sel.checklist.length} tasks complete`} color={getPct(sel)===100?C.green:C.gold} height={8}/>
          </div>
          {/* Custom task adder */}
          <div style={{display:'flex',gap:8,marginBottom:16}}>
            <input className="input" value={newTask} onChange={e=>setNewTask(e.target.value)} placeholder="Add custom task..." onKeyDown={e=>e.key==='Enter'&&addCustomTask(sel)}/>
            <button className="btn btn-sm btn-gold" onClick={()=>addCustomTask(sel)}><Ic n="plus" s={12}/>ADD</button>
          </div>
          {['Day 1','Day 2','Day 3','Day 4','Day 5','Day 7','Day 10','Week 2','Custom'].map(cat=>{
            const catTasks=sel.checklist.filter(t=>t.category===cat);
            if(catTasks.length===0) return null;
            return (
              <div key={cat} style={{marginBottom:16}}>
                <div className="label" style={{marginBottom:8}}>{cat}</div>
                {catTasks.map(task=>(
                  <div key={task.id} className="tr" style={{padding:'8px 0',display:'flex',gap:10,alignItems:'center'}}>
                    <div style={{width:18,height:18,border:`2px solid ${task.done?C.green:C.border}`,borderRadius:2,background:task.done?C.green:'transparent',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,cursor:'pointer',transition:'all .15s'}} onClick={()=>toggleCheck(sel,task.id)}>
                      {task.done&&<Ic n="check" s={10} c={C.bg}/>}
                    </div>
                    <span style={{fontSize:12,color:task.done?C.muted:C.text2,textDecoration:task.done?'line-through':undefined,flex:1,cursor:'pointer'}} onClick={()=>toggleCheck(sel,task.id)}>{task.task}</span>
                    <button className="btn btn-sm btn-danger" style={{padding:'1px 5px',flexShrink:0}} onClick={()=>removeTask(sel,task.id)}><Ic n="trash" s={10}/></button>
                  </div>
                ))}
              </div>
            );
          })}
        </Modal>
      )}
      {confirmOb&&<Confirm msg="Delete this onboarding?" onYes={()=>{deleteOnboarding(confirmOb);setConfirmOb(null);}} onNo={()=>setConfirmOb(null)}/>}
    </div>
  );
}

// ── ARIA AI ASSISTANT (Claude API powered) ──
function AriaSection() {
  const {clients,leads,pipeline,mrr,activeClients,agencyScore,notifications}=useApp();
  const [msgs,setMsgs]=useState([{role:'assistant',content:`ARIA online. I'm your Aurexion AI operator assistant.\n\nI have full context on your agency: ${activeClients} active clients, ${fmt$(mrr)} MRR, ${leads.length} leads in database, ${pipeline.length} pipeline deals. ${notifications.length>0?`\n\n⚠ ${notifications.length} alert(s) require attention.`:'\n\nAll systems nominal.'}\n\nWhat do you need?`}]);
  const [input,setInput]=useState('');
  const [loading,setLoading]=useState(false);
  const [apiKey,setApiKey]=useState('');
  const [showKey,setShowKey]=useState(false);
  const bottomRef=useRef();

  const QUICK=['Which clients are at risk this month?','Write a follow-up email for my top lead','What should my next action be for maximum revenue?','Analyze my pipeline and give me closing advice','Generate a LinkedIn post about AI automation for dental practices'];

  const agencyContext=`You are ARIA, the AI operations assistant for Aurexion — an elite AI automation agency run by ZEX (the founder). You have access to the following live agency data:

AGENCY OVERVIEW:
- Active clients: ${activeClients}
- Total MRR: ${fmt$(mrr)}
- Agency health score: ${agencyScore}/100
- Leads in database: ${leads.length}
- Pipeline deals: ${pipeline.length}

ACTIVE CLIENTS: ${clients.filter(c=>c.status==='Active').map(c=>`${c.name} (${c.niche}, ${fmt$(c.mrr)}/mo, health: ${c.healthScore}/10)`).join('; ')}

AT-RISK CLIENTS: ${clients.filter(c=>c.healthScore<6||c.status==='At Risk').map(c=>c.name).join(', ')||'None'}

TOP PIPELINE DEALS: ${pipeline.filter(d=>!['Won','Lost'].includes(d.stage)).sort((a,b)=>b.value-a.value).slice(0,5).map(d=>`${d.businessName} (${d.stage}, ${fmt$(d.value)}, ${d.probability}% close prob)`).join('; ')}

TOP LEADS: ${leads.sort((a,b)=>b.score-a.score).slice(0,5).map(l=>`${l.name} at ${l.businessName} (score: ${l.score}/10, status: ${l.status}, niche: ${l.niche})`).join('; ')}

ALERTS: ${notifications.map(n=>n.msg).join('; ')||'None'}

You are direct, strategic, and data-driven. Use the context above to give ZEX specific, actionable advice. Use real names and numbers from the data. Be concise but thorough. Format using clear sections when helpful.`;

  const send=async(text)=>{
    const q=text||input.trim();
    if(!q) return;
    if(!apiKey){setShowKey(true);return;}
    const userMsg={role:'user',content:q};
    setMsgs(p=>[...p,userMsg]);
    setInput('');
    setLoading(true);
    setTimeout(()=>bottomRef.current?.scrollIntoView({behavior:'smooth'}),100);
    try {
      const res=await fetch('https://api.anthropic.com/v1/messages',{
        method:'POST',
        headers:{'Content-Type':'application/json','x-api-key':apiKey,'anthropic-version':'2023-06-01'},
        body:JSON.stringify({model:'claude-sonnet-4-20250514',max_tokens:1000,system:agencyContext,messages:[...msgs.filter(m=>m.role!=='assistant'||msgs.indexOf(m)>0),userMsg].map(m=>({role:m.role,content:m.content}))})
      });
      const data=await res.json();
      const reply=data.content?.[0]?.text||'Error getting response. Check your API key.';
      setMsgs(p=>[...p,{role:'assistant',content:reply}]);
    } catch(e) {
      setMsgs(p=>[...p,{role:'assistant',content:'Connection error. Check your API key and internet connection.'}]);
    }
    setLoading(false);
    setTimeout(()=>bottomRef.current?.scrollIntoView({behavior:'smooth'}),100);
  };

  return (
    <div style={{padding:24,height:'100%',display:'flex',flexDirection:'column',overflow:'hidden'}} className="fade-in">
      <SH title="ARIA — AI OPERATIONS ASSISTANT">
        <span className="mono" style={{fontSize:9,color:C.green}}>● ONLINE</span>
        <button className="btn btn-sm" onClick={()=>setShowKey(!showKey)}><Ic n="settings" s={12}/>API KEY</button>
        <button className="btn btn-sm btn-danger" onClick={()=>setMsgs([{role:'assistant',content:'Conversation cleared. How can I help?'}])}>CLEAR</button>
      </SH>

      {showKey&&(
        <div className="card" style={{padding:16,marginBottom:16,borderLeft:`3px solid ${C.gold}`}}>
          <div className="label" style={{marginBottom:8}}>ANTHROPIC API KEY (stored locally, never sent to our servers)</div>
          <div style={{display:'flex',gap:8}}>
            <input className="input" type="password" value={apiKey} onChange={e=>setApiKey(e.target.value)} placeholder="sk-ant-api03-..."/>
            <button className="btn btn-gold" onClick={()=>{setShowKey(false);}}>SAVE KEY</button>
          </div>
          <div style={{fontSize:10,color:C.muted,marginTop:8}}>Get your key at console.anthropic.com · Usage billed to your Anthropic account</div>
        </div>
      )}

      <div style={{flex:1,overflowY:'auto',marginBottom:16,display:'flex',flexDirection:'column',gap:12,padding:'4px 0'}}>
        {msgs.map((m,i)=>(
          <div key={i} className={m.role==='user'?'aria-msg-user':'aria-msg-ai'}>
            <div style={{fontSize:9,color:C.muted,fontFamily:'JetBrains Mono',letterSpacing:'.1em',marginBottom:6}}>{m.role==='user'?'ZEX':'ARIA'}</div>
            <div style={{fontSize:12,color:C.text2,lineHeight:1.7,whiteSpace:'pre-wrap'}}>{m.content}</div>
          </div>
        ))}
        {loading&&(
          <div className="aria-msg-ai">
            <div style={{fontSize:9,color:C.muted,fontFamily:'JetBrains Mono',marginBottom:6}}>ARIA</div>
            <div style={{display:'flex',gap:6,alignItems:'center'}}>
              <div className="aria-thinking" style={{width:6,height:6,borderRadius:'50%',background:C.gold}}/>
              <div className="aria-thinking" style={{width:6,height:6,borderRadius:'50%',background:C.gold,animationDelay:'.2s'}}/>
              <div className="aria-thinking" style={{width:6,height:6,borderRadius:'50%',background:C.gold,animationDelay:'.4s'}}/>
              <span style={{fontSize:11,color:C.muted}}>Analyzing agency data...</span>
            </div>
          </div>
        )}
        <div ref={bottomRef}/>
      </div>

      <div style={{flexShrink:0}}>
        <div style={{display:'flex',gap:6,flexWrap:'wrap',marginBottom:10}}>
          {QUICK.map((q,i)=><button key={i} className="btn btn-sm" style={{fontSize:10}} onClick={()=>send(q)}>{q.slice(0,40)}{q.length>40?'...':''}</button>)}
        </div>
        <div style={{display:'flex',gap:8}}>
          <textarea className="textarea" value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();send();}}} placeholder="Ask ARIA anything about your agency... (Enter to send, Shift+Enter for newline)" rows={2} style={{flex:1,resize:'none'}}/>
          <button className="btn btn-gold" onClick={()=>send()} disabled={loading} style={{padding:'8px 20px',alignSelf:'stretch'}}><Ic n="send" s={16}/></button>
        </div>
      </div>
    </div>
  );
}

// ── OFFER STACK / PRICING CALCULATOR ──
function OfferStackSection() {
  const COLORS=[C.gold,C.blue,C.green,C.purple];
  const [packages,setPackages]=useState([
    {id:'p1',name:'STARTER',price:997,setupFee:497,services:['Missed Call AI','Review Generation'],color:C.blue,desc:'Perfect for small practices just getting started with AI automation.',idealFor:'1-3 location practices',deliveryTime:'72 hours',guarantee:'10 recovered calls in 30 days or refund'},
    {id:'p2',name:'GROWTH',price:1997,setupFee:997,services:['Missed Call AI','Review Generation','Lead Follow-up','Chatbot'],color:C.gold,desc:'Full automation suite for growing practices ready to scale.',idealFor:'Established practices with 50+ monthly leads',deliveryTime:'5 business days',guarantee:'25% increase in bookings or free month'},
    {id:'p3',name:'SCALE',price:2997,setupFee:1497,services:['Missed Call AI','Review Generation','Lead Follow-up','Voice Agent','GoHighLevel','Custom'],color:C.green,desc:'Complete done-for-you AI transformation for multi-location or high-volume businesses.',idealFor:'Multi-location or $1M+ revenue businesses',deliveryTime:'7-10 business days',guarantee:'ROI positive in 60 days or money back'},
  ]);
  const [tools,setTools]=useState([{id:'t1',name:'GoHighLevel',cost:297},{id:'t2',name:'Instantly.ai',cost:97},{id:'t3',name:'Vapi.ai',cost:50},{id:'t4',name:'Make.com',cost:29},{id:'t5',name:'Voiceflow',cost:49}]);
  const [numClients,setNumClients]=useState(5);
  const [churnRate,setChurnRate]=useState(5);
  const [outreachMath,setOutreachMath]=useState([['Emails sent/day','80'],['Reply rate','5%'],['Replies/day','4'],['Calls booked rate','25%'],['Calls/day','1'],['Close rate','33%'],['New clients/month','~10']]);
  const [editPkg,setEditPkg]=useState(null);
  const [addPkgOpen,setAddPkgOpen]=useState(false);
  const [editTool,setEditTool]=useState(null);
  const [addToolOpen,setAddToolOpen]=useState(false);
  const [confirmPkg,setConfirmPkg]=useState(null);
  const [confirmTool,setConfirmTool]=useState(null);
  const [editOutreach,setEditOutreach]=useState(false);
  const [outreachDraft,setOutreachDraft]=useState(null);
  const blankPkg={name:'NEW PLAN',price:0,setupFee:0,services:[],color:C.purple,desc:'',idealFor:'',deliveryTime:'',guarantee:''};
  const blankTool={name:'',cost:0};
  const totalToolCost=tools.reduce((s,t)=>s+(+t.cost||0),0);
  const costPerClient=totalToolCost/Math.max(1,numClients);

  const PkgModal=({pkg,onClose,onSave})=>{
    const [f,setF]=useState({...pkg,services:(pkg.services||[]).join(', ')});
    const ff=k=>e=>setF(p=>({...p,[k]:e.target.value}));
    return (
      <Modal title={pkg.id?'EDIT PACKAGE':'ADD PACKAGE'} isOpen={true} onClose={onClose} size="lg"
        onConfirm={()=>onSave({...f,price:+f.price,setupFee:+f.setupFee,services:f.services.split(',').map(s=>s.trim()).filter(Boolean),id:pkg.id||uid()})}
        confirmLabel="SAVE PACKAGE">
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
          <F label="Package Name"><input className="input" value={f.name} onChange={ff('name')}/></F>
          <F label="Color"><select className="select" value={f.color} onChange={ff('color')}>{[['Gold',C.gold],['Blue',C.blue],['Green',C.green],['Purple',C.purple],['Amber',C.amber],['Red',C.red]].map(([l,v])=><option key={v} value={v}>{l}</option>)}</select></F>
          <F label="Monthly Price ($)"><input className="input" type="number" value={f.price} onChange={ff('price')}/></F>
          <F label="Setup Fee ($)"><input className="input" type="number" value={f.setupFee} onChange={ff('setupFee')}/></F>
          <F label="Services (comma-separated)" style={{gridColumn:'1/-1'}}><input className="input" value={f.services} onChange={ff('services')} placeholder="Missed Call AI, Review Generation, Chatbot..."/></F>
          <F label="Description" style={{gridColumn:'1/-1'}}><textarea className="textarea" rows={2} value={f.desc} onChange={ff('desc')}/></F>
          <F label="Ideal For"><input className="input" value={f.idealFor} onChange={ff('idealFor')}/></F>
          <F label="Delivery Time"><input className="input" value={f.deliveryTime} onChange={ff('deliveryTime')}/></F>
          <F label="Guarantee" style={{gridColumn:'1/-1'}}><input className="input" value={f.guarantee} onChange={ff('guarantee')}/></F>
        </div>
      </Modal>
    );
  };

  const ToolModal=({tool,onClose,onSave})=>{
    const [f,setF]=useState({...tool});
    return (
      <Modal title={tool.id?'EDIT TOOL':'ADD TOOL'} isOpen={true} onClose={onClose} size="sm"
        onConfirm={()=>onSave({...f,cost:+f.cost,id:tool.id||uid()})} confirmLabel="SAVE TOOL">
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
          <F label="Tool Name"><input className="input" value={f.name||''} onChange={e=>setF(p=>({...p,name:e.target.value}))}/></F>
          <F label="Monthly Cost ($)"><input className="input" type="number" value={f.cost||''} onChange={e=>setF(p=>({...p,cost:e.target.value}))}/></F>
        </div>
      </Modal>
    );
  };

  return (
    <div style={{padding:24,overflowY:'auto',height:'100%'}} className="fade-in">
      <SH title="OFFER STACK & PRICING CALCULATOR">
        <button className="btn btn-sm" onClick={()=>setAddPkgOpen(true)}><Ic n="plus" s={13}/>ADD PACKAGE</button>
      </SH>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))',gap:16,marginBottom:24}}>
        {packages.map(pkg=>(
          <div key={pkg.id} className="card" style={{padding:24,borderTop:`3px solid ${pkg.color}`,position:'relative'}}>
            <div style={{position:'absolute',top:8,right:8,display:'flex',gap:4}}>
              <button className="btn btn-sm" style={{padding:'2px 6px'}} onClick={()=>setEditPkg(pkg)}><Ic n="edit" s={11}/></button>
              <button className="btn btn-sm btn-danger" style={{padding:'2px 6px'}} onClick={()=>setConfirmPkg(pkg.id)}><Ic n="trash" s={11}/></button>
            </div>
            <div className="head" style={{fontSize:14,color:pkg.color,letterSpacing:'.12em',marginBottom:8,paddingRight:60}}>{pkg.name}</div>
            <div className="mono" style={{fontSize:28,color:C.text,fontWeight:700,marginBottom:2}}>{fmt$(pkg.price)}<span style={{fontSize:14,color:C.muted}}>/mo</span></div>
            <div style={{fontSize:11,color:C.muted,marginBottom:16}}>+ {fmt$(pkg.setupFee)} setup fee</div>
            <div style={{fontSize:11,color:C.text2,marginBottom:16,lineHeight:1.6}}>{pkg.desc}</div>
            <div style={{display:'flex',flexDirection:'column',gap:6,marginBottom:16}}>
              {(pkg.services||[]).map(s=><div key={s} style={{display:'flex',gap:8,alignItems:'center',fontSize:11}}><Ic n="check" s={12} c={pkg.color}/>{s}</div>)}
            </div>
            <div style={{borderTop:`1px solid ${C.border}`,paddingTop:12,fontSize:10,color:C.muted}}>
              <div style={{marginBottom:4}}>Ideal for: <span style={{color:C.text2}}>{pkg.idealFor}</span></div>
              <div style={{marginBottom:4}}>Delivery: <span style={{color:C.gold,fontFamily:'JetBrains Mono'}}>{pkg.deliveryTime}</span></div>
              <div style={{color:C.green,fontSize:9,fontFamily:'JetBrains Mono'}}>{pkg.guarantee}</div>
            </div>
          </div>
        ))}
      </div>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:16}}>
        <div className="card" style={{padding:20}}>
          <div className="section-label" style={{marginBottom:16}}>MARGIN CALCULATOR</div>
          <div style={{marginBottom:16}}>
            <F label={`Number of clients on this tool stack: ${numClients}`}><input type="range" min={1} max={50} value={numClients} onChange={e=>setNumClients(+e.target.value)} style={{width:'100%'}}/></F>
          </div>
          <div style={{borderTop:`1px solid ${C.border}`,paddingTop:12}}>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:8}}>
              <span className="section-label" style={{fontSize:8}}>TOOLS</span>
              <button className="btn btn-sm" style={{padding:'2px 8px',fontSize:9}} onClick={()=>setAddToolOpen(true)}><Ic n="plus" s={10}/>ADD TOOL</button>
            </div>
            {tools.map(t=>(
              <div key={t.id} className="tr" style={{padding:'6px 0',display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                <span style={{fontSize:12}}>{t.name}</span>
                <div style={{display:'flex',gap:6,alignItems:'center'}}>
                  <span className="mono" style={{fontSize:12,color:C.red}}>{fmt$(t.cost)}/mo</span>
                  <button className="btn btn-sm" style={{padding:'1px 5px'}} onClick={()=>setEditTool(t)}><Ic n="edit" s={10}/></button>
                  <button className="btn btn-sm btn-danger" style={{padding:'1px 5px'}} onClick={()=>setConfirmTool(t.id)}><Ic n="trash" s={10}/></button>
                </div>
              </div>
            ))}
            <div className="tr" style={{padding:'8px 0',display:'flex',justifyContent:'space-between',borderTop:`1px solid ${C.border}`,marginTop:4}}>
              <span style={{fontWeight:600}}>Total Tool Cost</span>
              <span className="mono" style={{color:C.red,fontWeight:700}}>{fmt$(totalToolCost)}/mo</span>
            </div>
            <div style={{padding:'6px 0',display:'flex',justifyContent:'space-between'}}>
              <span style={{fontSize:11,color:C.muted}}>Cost per client ({numClients} clients)</span>
              <span className="mono" style={{color:C.amber}}>{fmt$(Math.round(costPerClient))}/mo</span>
            </div>
          </div>
          <div style={{marginTop:16,background:C.s2,padding:12,borderRadius:2}}>
            <div className="section-label" style={{marginBottom:10}}>PACKAGE MARGINS</div>
            {packages.map(pkg=>{
              const margin=pkg.price-costPerClient;
              const marginPct=Math.round((margin/pkg.price)*100);
              return (
                <div key={pkg.id} className="tr" style={{padding:'6px 0',display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                  <span style={{fontSize:11,color:pkg.color}}>{pkg.name}</span>
                  <div style={{textAlign:'right'}}>
                    <div className="mono" style={{fontSize:12,color:C.green}}>{fmt$(Math.round(margin))}/mo</div>
                    <div style={{fontSize:9,color:C.muted}}>{marginPct}% margin</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="card" style={{padding:20}}>
          <div className="section-label" style={{marginBottom:16}}>GROWTH PROJECTION</div>
          <F label={`Monthly churn rate: ${churnRate}%`} style={{marginBottom:16}}><input type="range" min={0} max={20} value={churnRate} onChange={e=>setChurnRate(+e.target.value)} style={{width:'100%'}}/></F>
          {[1,3,6,12].map(mo=>{
            const avgPkg=packages.reduce((s,p)=>s+p.price,0)/packages.length;
            const retained=Math.pow(1-churnRate/100,mo);
            const proj=Math.round(numClients*retained*avgPkg);
            return (
              <div key={mo} className="tr" style={{padding:'8px 0',display:'flex',justifyContent:'space-between'}}>
                <span style={{fontSize:12}}>Month {mo}</span>
                <span className="mono" style={{fontSize:14,color:C.gold,fontWeight:700}}>{fmt$(proj)}/mo</span>
              </div>
            );
          })}
          <div style={{marginTop:16,background:C.s2,padding:12,borderRadius:2}}>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:8}}>
              <span className="section-label">OUTREACH MATH</span>
              <button className="btn btn-sm" style={{padding:'2px 8px',fontSize:9}} onClick={()=>{setOutreachDraft(outreachMath.map(r=>[...r]));setEditOutreach(true);}}><Ic n="edit" s={10}/>EDIT</button>
            </div>
            {outreachMath.map(([k,v],i)=>(
              <div key={i} className="tr" style={{padding:'5px 0',display:'flex',justifyContent:'space-between'}}>
                <span style={{fontSize:11,color:C.muted}}>{k}</span>
                <span className="mono" style={{fontSize:11,color:C.gold}}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Package modals */}
      {(editPkg||addPkgOpen)&&<PkgModal pkg={editPkg||blankPkg} onClose={()=>{setEditPkg(null);setAddPkgOpen(false);}} onSave={pkg=>{editPkg?setPackages(p=>p.map(x=>x.id===pkg.id?pkg:x)):setPackages(p=>[...p,pkg]);setEditPkg(null);setAddPkgOpen(false);}}/>}
      {confirmPkg&&<Confirm msg="Delete this package?" onYes={()=>{setPackages(p=>p.filter(x=>x.id!==confirmPkg));setConfirmPkg(null);}} onNo={()=>setConfirmPkg(null)}/>}

      {/* Tool modals */}
      {(editTool||addToolOpen)&&<ToolModal tool={editTool||blankTool} onClose={()=>{setEditTool(null);setAddToolOpen(false);}} onSave={t=>{editTool?setTools(p=>p.map(x=>x.id===t.id?t:x)):setTools(p=>[...p,t]);setEditTool(null);setAddToolOpen(false);}}/>}
      {confirmTool&&<Confirm msg="Delete this tool?" onYes={()=>{setTools(p=>p.filter(x=>x.id!==confirmTool));setConfirmTool(null);}} onNo={()=>setConfirmTool(null)}/>}

      {/* Outreach math edit modal */}
      <Modal title="EDIT OUTREACH MATH" isOpen={editOutreach} onClose={()=>setEditOutreach(false)} size="sm"
        onConfirm={()=>{setOutreachMath(outreachDraft);setEditOutreach(false);}} confirmLabel="SAVE">
        {outreachDraft&&outreachDraft.map(([k,v],i)=>(
          <div key={i} style={{display:'flex',gap:8,marginBottom:8,alignItems:'center'}}>
            <input className="input" value={k} style={{flex:2}} onChange={e=>{const d=[...outreachDraft];d[i]=[e.target.value,d[i][1]];setOutreachDraft(d);}}/>
            <input className="input" value={v} style={{flex:1}} onChange={e=>{const d=[...outreachDraft];d[i]=[d[i][0],e.target.value];setOutreachDraft(d);}}/>
            <button className="btn btn-sm btn-danger" style={{padding:'3px 6px'}} onClick={()=>setOutreachDraft(d=>d.filter((_,j)=>j!==i))}><Ic n="trash" s={11}/></button>
          </div>
        ))}
        {outreachDraft&&<button className="btn btn-sm" style={{marginTop:4}} onClick={()=>setOutreachDraft(d=>[...d,['New Metric','0']])}><Ic n="plus" s={11}/>ADD ROW</button>}
      </Modal>
    </div>
  );
}
// ══════════════════════════════════════════════════════════
// G: NAVIGATION + GLOBAL FEATURES + APP ROOT
// ══════════════════════════════════════════════════════════

const NAV = [
  {id:'overview',label:'OVERVIEW',icon:'home'},
  {id:'leads',label:'LEADS',icon:'users'},
  {id:'pipeline',label:'PIPELINE',icon:'target'},
  {id:'clients',label:'CLIENTS',icon:'briefcase'},
  {id:'revenue',label:'REVENUE',icon:'dollar'},
  {id:'meta-ads',label:'META ADS',icon:'barChart'},
  {id:'campaigns',label:'CAMPAIGNS',icon:'mail'},
  {id:'automations',label:'AUTOMATIONS',icon:'zap'},
  {id:'content',label:'CONTENT',icon:'newspaper'},
  {id:'team',label:'TEAM',icon:'user'},
  {id:'intelligence',label:'INTELLIGENCE',icon:'shield'},
  {id:'proposals',label:'PROPOSALS',icon:'fileText'},
  {id:'onboarding',label:'ONBOARDING',icon:'clipboard'},
  {id:'aria',label:'ARIA AI',icon:'cpu'},
  {id:'offerstack',label:'OFFER STACK',icon:'package'},
  {id:'settings',label:'SETTINGS',icon:'settings'},
];

function Sidebar({active,setActive,mrr,activeClients,notifications}) {
  return (
    <div style={{width:220,flexShrink:0,background:C.s1,borderRight:`1px solid ${C.border}`,display:'flex',flexDirection:'column',height:'100%',overflow:'hidden'}}>
      <div style={{padding:'16px 16px 12px',borderBottom:`1px solid ${C.border}`}}>
        <div className="head" style={{fontSize:15,letterSpacing:'.18em',color:C.gold}}>AUREXION</div>
        <div className="mono" style={{fontSize:8,color:C.muted,letterSpacing:'.2em',marginTop:2}}>COMMAND CENTER v3.0</div>
      </div>
      <div style={{padding:'10px 14px',borderBottom:`1px solid ${C.border}`,display:'flex',gap:0}}>
        <div style={{flex:1,textAlign:'center',borderRight:`1px solid ${C.border}`,paddingRight:8}}>
          <div className="mono" style={{fontSize:9,color:C.muted,marginBottom:2}}>MRR</div>
          <div className="mono" style={{fontSize:13,color:C.gold,fontWeight:700}}>{fmtK(mrr)}</div>
        </div>
        <div style={{flex:1,textAlign:'center',paddingLeft:8}}>
          <div className="mono" style={{fontSize:9,color:C.muted,marginBottom:2}}>CLIENTS</div>
          <div className="mono" style={{fontSize:13,color:C.green,fontWeight:700}}>{activeClients}</div>
        </div>
      </div>
      <nav style={{flex:1,overflowY:'auto',padding:'6px 0'}}>
        {NAV.map((item,idx)=>(
          <div key={item.id} className={`nav-item ${active===item.id?'active':''}`} onClick={()=>setActive(item.id)}>
            <span className="mono" style={{fontSize:9,opacity:.4,minWidth:18}}>{String(idx+1).padStart(2,'0')}</span>
            <Ic n={item.icon} s={13} c={active===item.id?C.gold:'currentColor'}/>
            <span style={{flex:1}}>{item.label}</span>
            {item.id==='aria'&&<span style={{fontSize:8,padding:'1px 4px',background:`${C.gold}20`,color:C.gold,fontFamily:'JetBrains Mono',borderRadius:2}}>AI</span>}
            {item.id==='overview'&&notifications>0&&<span style={{width:16,height:16,borderRadius:'50%',background:C.red,color:'#fff',fontSize:9,display:'flex',alignItems:'center',justifyContent:'center',fontFamily:'JetBrains Mono'}}>{notifications}</span>}
          </div>
        ))}
      </nav>
      <div style={{padding:'10px 14px',borderTop:`1px solid ${C.border}`}}>
        <div style={{display:'flex',alignItems:'center',gap:6}}>
          <span className="dot" style={{background:C.green,width:6,height:6}}/>
          <span className="mono" style={{fontSize:8,color:C.muted}}>ALL SYSTEMS OPERATIONAL</span>
        </div>
        <div className="mono" style={{fontSize:8,color:C.muted,marginTop:4}}>{new Date().toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}).toUpperCase()}</div>
      </div>
    </div>
  );
}

function TopBar({onSearch,onNotif,onQuickAdd,onShortcuts}) {
  const {activeSection,notifications}=useApp();
  const label=NAV.find(n=>n.id===activeSection)?.label||'OVERVIEW';
  return (
    <div style={{height:44,background:C.s1,borderBottom:`1px solid ${C.border}`,display:'flex',alignItems:'center',paddingLeft:20,paddingRight:16,gap:12,flexShrink:0}}>
      <div style={{flex:1,display:'flex',alignItems:'center',gap:6}}>
        <span className="mono" style={{fontSize:9,color:C.muted}}>AUREXION</span>
        <Ic n="chevRight" s={10} c={C.muted}/>
        <span className="mono" style={{fontSize:9,color:C.gold}}>{label}</span>
      </div>
      <button className="btn btn-sm" onClick={onShortcuts} style={{gap:4}}>
        <span className="shortcut-key">?</span>
        <span>SHORTCUTS</span>
      </button>
      <button className="btn btn-sm" onClick={onSearch} style={{gap:6}}>
        <Ic n="search" s={12}/>SEARCH
        <span className="shortcut-key">⌘K</span>
      </button>
      <div style={{position:'relative'}}>
        <button className="btn btn-sm" onClick={onNotif} style={{padding:'4px 8px'}}>
          <Ic n="bell" s={14}/>
          {notifications.length>0&&<span style={{position:'absolute',top:-4,right:-4,width:16,height:16,background:C.red,borderRadius:'50%',fontSize:9,display:'flex',alignItems:'center',justifyContent:'center',color:'#fff',fontFamily:'JetBrains Mono'}}>{notifications.length}</span>}
        </button>
      </div>
      <button className="btn btn-gold btn-sm" onClick={onQuickAdd}><Ic n="plus" s={13}/>QUICK ADD</button>
    </div>
  );
}

function MainContent({section}) {
  const views={
    overview:OverviewSection,leads:LeadsSection,pipeline:PipelineSection,
    clients:ClientsSection,revenue:RevenueSection,'meta-ads':MetaAdsSection,
    campaigns:CampaignsSection,automations:AutomationsSection,
    content:ContentSection,team:TeamSection,intelligence:IntelligenceSection,
    proposals:ProposalSection,onboarding:OnboardingSection,
    aria:AriaSection,offerstack:OfferStackSection,settings:SettingsSection,
  };
  const View=views[section]||OverviewSection;
  return <div style={{flex:1,overflow:'hidden',background:C.bg}}><View/></div>;
}

function GlobalSearch({onClose}) {
  const {leads,clients,pipeline,tasks,setActiveSection}=useApp();
  const [q,setQ]=useState('');
  const [dq,setDq]=useState('');
  const ref=useRef();
  useEffect(()=>{setTimeout(()=>ref.current?.focus(),50);},[]);
  useEffect(()=>{const t=setTimeout(()=>setDq(q),200);return()=>clearTimeout(t);},[q]);
  const results=useMemo(()=>{
    if(!dq||dq.length<2) return [];
    const ql=dq.toLowerCase();
    const res=[];
    leads.filter(l=>(l.name||'').toLowerCase().includes(ql)||(l.businessName||'').toLowerCase().includes(ql)||(l.email||'').toLowerCase().includes(ql)).slice(0,4).forEach(l=>res.push({type:'LEAD',label:l.name,sub:l.businessName,section:'leads',color:C.gold}));
    clients.filter(c=>(c.name||'').toLowerCase().includes(ql)||(c.contact||'').toLowerCase().includes(ql)).slice(0,3).forEach(c=>res.push({type:'CLIENT',label:c.name,sub:`${fmt$(c.mrr)}/mo · ${c.niche}`,section:'clients',color:C.green}));
    pipeline.filter(d=>(d.businessName||'').toLowerCase().includes(ql)).slice(0,3).forEach(d=>res.push({type:'DEAL',label:d.businessName,sub:`${d.stage} · ${fmt$(d.value)}`,section:'pipeline',color:C.blue}));
    tasks.filter(t=>(t.title||'').toLowerCase().includes(ql)).slice(0,3).forEach(t=>res.push({type:'TASK',label:t.title,sub:t.status,section:'team',color:C.purple}));
    return res;
  },[dq,leads,clients,pipeline,tasks]);
  return (
    <div className="search-overlay" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="search-box">
        <div style={{display:'flex',alignItems:'center',gap:10,padding:'12px 16px',borderBottom:`1px solid ${C.border}`}}>
          <Ic n="search" s={16} c={C.gold}/>
          <input ref={ref} value={q} onChange={e=>setQ(e.target.value)} placeholder="Search leads, clients, deals, tasks..." style={{flex:1,background:'none',border:'none',outline:'none',fontSize:14,color:C.text}} onKeyDown={e=>e.key==='Escape'&&onClose()}/>
          <span style={{fontSize:10,color:C.muted,fontFamily:'JetBrains Mono'}}>ESC to close</span>
        </div>
        {dq.length<2?<div style={{padding:24,textAlign:'center',color:C.muted,fontSize:12}}>Type at least 2 characters to search...</div>:results.length===0?<div style={{padding:24,textAlign:'center',color:C.muted,fontSize:12}}>No results for "{dq}"</div>:(
          <div style={{padding:8,overflowY:'auto',maxHeight:400}}>
            {results.map((r,i)=>(
              <div key={i} className="row-hover" style={{display:'flex',alignItems:'center',gap:12,padding:'10px 12px',cursor:'pointer',borderRadius:2}} onClick={()=>{setActiveSection(r.section);onClose();}}>
                <span className="badge" style={{background:`${r.color}20`,color:r.color,minWidth:56,justifyContent:'center'}}>{r.type}</span>
                <div><div style={{fontSize:13,fontWeight:600}}>{r.label}</div><div style={{fontSize:11,color:C.muted}}>{r.sub}</div></div>
                <Ic n="chevRight" s={13} c={C.muted} style={{marginLeft:'auto'}}/>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function QuickAdd({onClose}) {
  const {setActiveSection}=useApp();
  const opts=[
    {label:'ADD LEAD',icon:'users',section:'leads'},
    {label:'ADD DEAL',icon:'target',section:'pipeline'},
    {label:'LOG TRANSACTION',icon:'dollar',section:'revenue'},
    {label:'ADD TASK',icon:'checkCircle',section:'team'},
    {label:'NEW PROPOSAL',icon:'fileText',section:'proposals'},
    {label:'LOG AD SPEND',icon:'barChart',section:'meta-ads'},
    {label:'ADD CONTENT',icon:'newspaper',section:'content'},
    {label:'ASK ARIA',icon:'cpu',section:'aria'},
  ];
  return (
    <div className="overlay" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="card" style={{padding:6,width:260}} onClick={e=>e.stopPropagation()}>
        <div style={{padding:'8px 12px',borderBottom:`1px solid ${C.border}`,marginBottom:4}}>
          <span className="section-label">QUICK ADD</span>
        </div>
        {opts.map(o=>(
          <button key={o.label} className="btn" style={{width:'100%',justifyContent:'flex-start',padding:'9px 12px',border:'none',borderBottom:`1px solid ${C.border}`,borderRadius:0,fontSize:11}} onClick={()=>{setActiveSection(o.section);onClose();}}>
            <Ic n={o.icon} s={13} c={C.gold}/>{o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function NotifPanel({onClose}) {
  const {notifications,setActiveSection}=useApp();
  return (
    <div className="notif-panel slide-down">
      <div style={{padding:'10px 16px',borderBottom:`1px solid ${C.border}`,display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <span className="section-label">ALERTS ({notifications.length})</span>
        <button className="btn btn-sm" style={{padding:'3px 6px'}} onClick={onClose}><Ic n="x" s={12}/></button>
      </div>
      {notifications.length===0?<div style={{padding:24,textAlign:'center'}}><Ic n="checkCircle" s={24} c={C.green} style={{margin:'0 auto 8px'}}/><div style={{fontSize:11,color:C.muted}}>All systems nominal</div></div>:(
        notifications.map((n,i)=>(
          <div key={i} style={{padding:'10px 16px',borderBottom:`1px solid ${C.border}`,display:'flex',gap:10,alignItems:'flex-start',cursor:'pointer'}} onClick={()=>{setActiveSection(n.section);onClose();}}>
            <Ic n="alert" s={14} c={n.type==='danger'?C.red:C.amber} style={{flexShrink:0,marginTop:1}}/>
            <span style={{fontSize:11,color:n.type==='danger'?C.red:C.amber,lineHeight:1.4}}>{n.msg}</span>
          </div>
        ))
      )}
    </div>
  );
}

function ShortcutsModal({onClose}) {
  const shortcuts=[
    ['⌘ K','Global search'],['?','Show shortcuts'],['Escape','Close modal / drawer'],
    ['1-9','Navigate sections (planned)'],['Enter','Confirm action in modal'],
  ];
  return (
    <Modal title="KEYBOARD SHORTCUTS" isOpen={true} onClose={onClose} size="sm">
      {shortcuts.map(([key,desc])=>(
        <div key={key} className="tr" style={{padding:'8px 0',display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <span style={{fontSize:12,color:C.text2}}>{desc}</span>
          <span className="shortcut-key">{key}</span>
        </div>
      ))}
    </Modal>
  );
}

// ══ ROOT APP — initData runs SYNCHRONOUSLY before render ══
// initData() not needed - state initialized from SAMPLE data via lsGet fallback

function App() {
  return (
    <AppProvider>
      <AppShell/>
    </AppProvider>
  );
}

function AppShell() {
  const {activeSection,setActiveSection,globalSearchOpen,setGlobalSearchOpen,quickAddOpen,setQuickAddOpen,notifOpen,setNotifOpen,shortcutsOpen,setShortcutsOpen,mrr,activeClients,notifications}=useApp();

  useEffect(()=>{
    const h=e=>{
      if((e.metaKey||e.ctrlKey)&&e.key==='k'){e.preventDefault();setGlobalSearchOpen(true);}
      if(e.key==='?'&&!e.target.matches('input,textarea')){setShortcutsOpen(true);}
      if(e.key==='Escape'){setGlobalSearchOpen(false);setQuickAddOpen(false);setNotifOpen(false);setShortcutsOpen(false);}
    };
    window.addEventListener('keydown',h);
    return()=>window.removeEventListener('keydown',h);
  },[]);

  return (
    <div style={{display:'flex',flexDirection:'column',height:'100vh',overflow:'hidden'}}>
      <TopBar onSearch={()=>setGlobalSearchOpen(true)} onNotif={()=>setNotifOpen(n=>!n)} onQuickAdd={()=>setQuickAddOpen(true)} onShortcuts={()=>setShortcutsOpen(true)}/>
      <div style={{display:'flex',flex:1,overflow:'hidden'}}>
        <Sidebar active={activeSection} setActive={setActiveSection} mrr={mrr} activeClients={activeClients} notifications={notifications.length}/>
        <MainContent section={activeSection}/>
      </div>
      {globalSearchOpen&&<GlobalSearch onClose={()=>setGlobalSearchOpen(false)}/>}
      {quickAddOpen&&<QuickAdd onClose={()=>setQuickAddOpen(false)}/>}
      {notifOpen&&<NotifPanel onClose={()=>setNotifOpen(false)}/>}
      {shortcutsOpen&&<ShortcutsModal onClose={()=>setShortcutsOpen(false)}/>}
      <ToastContainer/>
    </div>
  );
}


  
export default App;
