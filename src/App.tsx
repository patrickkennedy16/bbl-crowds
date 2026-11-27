import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";
import { Activity, ArrowUpRight, CalendarDays, ChevronDown, Database, MapPin, Trophy, Users } from "lucide-react";
import { seasons, venues, audit, recordCrowd } from "./data";

const fmt=(n:number)=>new Intl.NumberFormat("en-AU").format(Math.round(n));
const compact=(n:number)=>n>=1000000?(n/1000000).toFixed(1)+"m":n>=1000?(n/1000).toFixed(0)+"k":String(n);
type Mode="standard"|"all"|"covid";
export default function App(){
 const [mode,setMode]=useState<Mode>("standard");
 const [section,setSection]=useState("Overview");
 const filtered=useMemo(()=>seasons.filter(s=>mode==="all"||(mode==="covid"?s.covid:!s.covid)),[mode]);
 const totals=useMemo(()=>({matches:filtered.reduce((a,s)=>a+s.matches,0),crowds:filtered.reduce((a,s)=>a+s.announced,0),attendance:filtered.reduce((a,s)=>a+s.total,0),average:filtered.reduce((a,s)=>a+s.total,0)/filtered.reduce((a,s)=>a+s.announced,0)}),[filtered]);
 const nav=["Overview","Seasons","Teams","Venues","Records","Data Explorer"];
 return <div className="app-shell">
  <aside className="sidebar"><div className="brand"><div className="brand-mark">B</div><div><strong>BBL CROWDS</strong><span>THE ATTENDANCE INDEX</span></div></div>
   <div className="side-label">ANALYTICS</div><nav>{nav.map((n,i)=><button key={n} className={section===n?"nav-item active":"nav-item"} onClick={()=>setSection(n)}><span className="nav-icon">{[<Activity/>,<CalendarDays/>,<Users/>,<MapPin/>,<Trophy/>,<Database/>][i]}</span>{n}{n==="Overview"&&<span className="nav-dot"/>}</button>)}</nav>
   <div className="sidebar-bottom"><div className="live-dot"/> HISTORICAL DATABASE <span>2011—2026</span></div>
  </aside>
  <main className="main"><header className="topbar"><div className="breadcrumb">BBL CROWDS <span>/</span> {section.toUpperCase()}</div><div className="top-right"><span className="season-tag">15 SEASONS</span><div className="avatar">BC</div></div></header>
   <div className="content"><div className="page-heading"><div><div className="eyebrow">THE NUMBERS BEHIND THE BIG BASH</div><h1>{section==="Overview"?"Attendance overview":section}</h1><p>Every crowd. Every season. The story of the Big Bash, told through data.</p></div><div className="mode-select"><label htmlFor="mode">DATASET</label><div className="select-wrap"><select id="mode" value={mode} onChange={e=>setMode(e.target.value as Mode)}><option value="standard">Standard analysis</option><option value="all">All seasons</option><option value="covid">COVID seasons only</option></select><ChevronDown size={15}/></div></div></div>
    <div className="mode-note">{mode==="standard"?"Standard analysis excludes BBL|10 and BBL|11 due to exceptional COVID disruption.":mode==="all"?"All 15 seasons included, including COVID-affected seasons BBL|10 and BBL|11.":"Showing only COVID-affected seasons BBL|10 and BBL|11."}</div>
    <section className="kpi-grid">
     <Kpi label="TOTAL ATTENDANCE" value={compact(totals.attendance)} detail={fmt(totals.attendance)+" announced spectators"} icon={<Users/>}/>
     <Kpi label="AVERAGE CROWD" value={fmt(totals.average)} detail="Per match with an announced crowd" icon={<Activity/>}/>
     <Kpi label="MATCHES" value={fmt(totals.matches)} detail={fmt(totals.crowds)+" with crowd figures"} icon={<CalendarDays/>}/>
     <Kpi label="SEASONS" value={String(filtered.length).padStart(2,"0")} detail={mode==="standard"?"13 standard comparison seasons":mode==="covid"?"2 COVID-affected seasons":"Complete 15-season history"} icon={<Database/>}/>
    </section>
    <section className="chart-grid"><div className="panel chart-panel"><div className="panel-head"><div><div className="panel-kicker">SEASONAL PERFORMANCE</div><h2>Average attendance</h2></div><span className="unit-pill">SPECTATORS / MATCH</span></div><div className="chart"><ResponsiveContainer width="100%" height="100%"><AreaChart data={filtered} margin={{top:12,right:10,left:0,bottom:0}}><defs><linearGradient id="fillOrange" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#ff762e" stopOpacity={0.28}/><stop offset="95%" stopColor="#ff762e" stopOpacity={0}/></linearGradient></defs><CartesianGrid stroke="#272d32" vertical={false}/><XAxis dataKey="season" tick={{fill:"#899198",fontSize:11}} axisLine={false} tickLine={false}/><YAxis tickFormatter={compact} tick={{fill:"#899198",fontSize:11}} axisLine={false} tickLine={false} width={42}/><Tooltip contentStyle={{background:"#1b2024",border:"1px solid #343b41",borderRadius:8,color:"#fff"}} formatter={(v:number)=>[fmt(v),"Average crowd"]}/><Area type="monotone" dataKey="average" stroke="#ff762e" strokeWidth={2.5} fill="url(#fillOrange)" activeDot={{r:5,fill:"#ff762e",stroke:"#171b1f",strokeWidth:2}}/></AreaChart></ResponsiveContainer></div><div className="chart-foot"><span><i className="legend-dot"/> Average attendance by season</span><span>Abandoned matches excluded</span></div></div>
     <div className="panel insight-panel"><div className="panel-kicker">THE BIGGEST DAY OUT</div><div className="record-number">{fmt(recordCrowd.attendance)}</div><div className="record-caption">HIGHEST RECORDED CROWD</div><div className="record-divider"/><div className="record-match"><strong>{recordCrowd.home}</strong><span>vs</span><strong>{recordCrowd.away}</strong></div><div className="record-meta"><MapPin size={14}/>{recordCrowd.venue} <span>•</span> {recordCrowd.date}</div><div className="record-season">{recordCrowd.season}</div><div className="record-bottom">THE BIG BASH'S BIGGEST CROWD <ArrowUpRight size={15}/></div></div>
    </section>
    <section className="lower-grid"><div className="panel table-panel"><div className="panel-head"><div><div className="panel-kicker">THE LONG VIEW</div><h2>Season by season</h2></div><button className="text-button" onClick={()=>setSection("Seasons")}>VIEW SEASONS <ArrowUpRight size={14}/></button></div><div className="table-scroll"><table><thead><tr><th>SEASON</th><th>MATCHES</th><th>TOTAL CROWD</th><th>AVG. CROWD</th></tr></thead><tbody>{filtered.map(s=><tr key={s.season}><td className="season-cell">{s.season}{s.covid&&<em>COVID</em>}</td><td>{s.matches}</td><td>{fmt(s.total)}</td><td className="avg-cell">{fmt(s.average)}</td></tr>)}</tbody></table></div></div>
     <div className="panel venues-panel"><div className="panel-head"><div><div className="panel-kicker">WHERE THE CROWDS GATHER</div><h2>Leading venues</h2></div><MapPin size={17} className="muted-icon"/></div><div className="venue-list">{venues.slice(0,6).map((v,i)=><div className="venue-row" key={v.name}><span className="venue-rank">{String(i+1).padStart(2,"0")}</span><div className="venue-info"><div><strong>{v.name}</strong><span>{fmt(v.matches)} matches</span></div><div className="bar-track"><div className="bar-fill" style={{width:(v.average/venues[0].average*100)+"%"}}/></div></div><b>{fmt(v.average)}</b></div>)}</div><div className="venue-foot">Average crowd · standard seasons</div></div></section>
    <footer><span>BBL CROWDS 2.0</span><span>BUILT FOR THE LOVE OF THE GAME.</span><span>DATASET · {audit.records} MATCHES</span></footer>
   </div>
  </main>
 </div>
}
function Kpi({label,value,detail,icon}:{label:string,value:string,detail:string,icon:ReactNode}){return <div className="panel kpi"><div className="kpi-top"><span>{label}</span><div className="kpi-icon">{icon}</div></div><div className="kpi-value">{value}</div><div className="kpi-detail">{detail}</div></div>}
