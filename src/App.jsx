import { useEffect, useState } from "react";
import * as XLSX from "xlsx";
import { collection, getDocs } from "firebase/firestore";
import { db } from "./firebase";
import { LayoutDashboard, CalendarDays, Users, Trophy, ClipboardList, ChartBar, BookOpen, Download, Sun, Moon, Menu, X, ChevronRight, MapPin, RefreshCw } from "lucide-react";
import "flag-icons/css/flag-icons.min.css";
import "./App.css";

const matches = [
  { "id": 1, "group": "A", "date": "11 Jun 2026", "stadium": "Estadio Ciudad de México", "a": "México", "b": "Sudáfrica" },
  { "id": 2, "group": "A", "date": "11 Jun 2026", "stadium": "Estadio Guadalajara", "a": "Corea del Sur", "b": "República Checa" },
  { "id": 3, "group": "B", "date": "12 Jun 2026", "stadium": "Estadio Toronto", "a": "Canadá", "b": "Bosnia y Herzegovina" },
  { "id": 4, "group": "D", "date": "12 Jun 2026", "stadium": "Estadio Los Angeles", "a": "Estados Unidos", "b": "Paraguay" },
  { "id": 5, "group": "B", "date": "13 Jun 2026", "stadium": "Estadio Bahía de San Francisco", "a": "Catar", "b": "Suiza" },
  { "id": 6, "group": "C", "date": "13 Jun 2026", "stadium": "Estadio Nueva York / Nueva Jersey", "a": "Brasil", "b": "Marruecos" },
  { "id": 7, "group": "C", "date": "13 Jun 2026", "stadium": "Estadio Boston", "a": "Haití", "b": "Escocia" },
  { "id": 8, "group": "D", "date": "13 Jun 2026", "stadium": "Estadio BC Place Vancouver", "a": "Australia","b": "Turquía" },
  { "id": 9, "group": "E", "date": "14 Jun 2026", "stadium": "Estadio Houston", "a": "Alemania", "b": "Curazao" },
  { "id" :10, "group": "F" , "date" : "14 Jun 2026" ,"stadium": "Estadio Dallas", "a": "Países Bajos","b":"Japón" },
  { "id": 11, "group": "E", "date": "14 Jun 2026", "stadium": "Estadio Filadelfia", "a": "Costa de Marfil", "b": "Ecuador" },
  { "id": 12, "group": "F", "date": "14 Jun 2026", "stadium": "Estadio Monterrey", "a": "Suecia", "b": "Túnez" },
  { "id": 13, "group": "H", "date": "15 Jun 2026", "stadium": "Estadio Atlanta", "a": "España", "b": "Cabo Verde" },
  { "id": 14, "group": "G", "date": "15 Jun 2026", "stadium": "Estadio de Seattle", "a": "Bélgica", "b": "Egipto" },
  { "id": 15, "group": "H", "date": "15 Jun 2026", "stadium": "Estadio Miami", "a": "Arabia Saudita", "b": "Uruguay" },
  { "id": 16, "group": "G", "date": "15 Jun 2026", "stadium": "Estadio Los Ángeles", "a": "RI de Irán", "b": "Nueva Zelanda" },
  { "id": 17, "group": "I", "date": "16 Jun 2026", "stadium": "Estadio Nueva York / Nueva Jersey", "a": "Francia", "b": "Senegal" },
  { "id": 18, "group": "I", "date": "16 Jun 2026", "stadium": "Estadio Boston", "a": "Irak", "b": "Noruega" },
  { "id": 19, "group": "J", "date": "16 Jun 2026", "stadium": "Estadio Kansas City", "a": "Argentina", "b": "Argelia" },
  { "id": 20, "group": "J", "date": "16 Jun 2026", "stadium": "Estadio Bahía de San Francisco", "a": "Austria", "b": "Jordania" },
  { "id": 21, "group": "K", "date": "17 Jun 2026", "stadium": "Estadio Houston", "a": "Portugal", "b": "RD Congo" },
  { "id": 22, "group": "L", "date": "17 Jun 2026", "stadium": "Estadio Dallas", "a": "Inglaterra", "b": "Croacia" },
  { "id": 23, "group": "L", "date": "17 Jun 2026", "stadium": "Estadio Toronto", "a": "Ghana", "b": "Panamá" },
  { "id": 24, "group": "K", "date": "17 Jun 2026", "stadium": "Estadio Ciudad de México", "a": "Uzbekistán", "b": "Colombia" },
  { "id": 25, "group": "A", "date": "18 Jun 2026", "stadium": "Estadio Atlanta", "a": "República Checa", "b": "Sudáfrica" },
  { "id": 26, "group": "B", "date": "18 Jun 2026", "stadium": "Estadio Los Ángeles", "a": "Suiza", "b": "Bosnia y Herzegovina" },
  { "id": 27, "group": "B", "date": "18 Jun 2026", "stadium": "Estadio BC Place Vancouver", "a": "Canadá", "b": "Catar" },
  { "id": 28, "group": "A", "date": "18 Jun 2026", "stadium": "Estadio Guadalajara", "a": "México", "b": "Corea del Sur" },
  { "id": 29, "group": "D", "date": "19 Jun 2026", "stadium": "Estadio de Seattle", "a": "Estados Unidos", "b": "Australia" },
  { "id": 30, "group": "C", "date": "19 Jun 2026", "stadium": "Estadio Boston", "a": "Escocia", "b": "Marruecos" },
  { "id": 31, "group": "C", "date": "19 Jun 2026", "stadium": "Estadio Filadelfia", "a": "Brasil", "b": "Haití" },
  { "id": 32, "group": "D", "date": "19 Jun 2026", "stadium": "Estadio Bahía de San Francisco", "a": "Turquía", "b": "Paraguay" },
  { "id": 33, "group": "F", "date": "20 Jun 2026", "stadium": "Estadio Houston", "a": "Países Bajos", "b": "Suecia" },
  { "id": 34, "group": "E", "date": "20 Jun 2026", "stadium": "Estadio Toronto", "a": "Alemania", "b": "Costa de Marfil" },
  { "id": 35, "group": "E", "date": "20 Jun 2026", "stadium": "Estadio Kansas City", "a": "Ecuador", "b": "Curazao" },
  { "id": 36, "group": "F", "date": "20 Jun 2026", "stadium": "Estadio Monterrey", "a": "Túnez", "b": "Japón" },
  { "id": 37, "group": "H", "date": "21 Jun 2026", "stadium": "Estadio Atlanta", "a": "España", "b": "Arabia Saudita" },
  { "id": 38, "group": "G", "date": "21 Jun 2026", "stadium": "Estadio Los Ángeles", "a": "Bélgica", "b": "RI de Irán" },
  { "id": 39, "group": "H", "date": "21 Jun 2026", "stadium": "Estadio Miami", "a": "Uruguay", "b": "Cabo Verde" },
  { "id": 40, "group": "G", "date": "21 Jun 2026", "stadium": "Estadio BC Place Vancouver", "a": "Nueva Zelanda", "b": "Egipto" },
  { "id": 41, "group": "J", "date": "22 Jun 2026", "stadium": "Estadio Dallas", "a": "Argentina", "b": "Austria" },
  { "id": 42, "group": "I", "date": "22 Jun 2026", "stadium": "Estadio Filadelfia", "a": "Francia", "b": "Irak" },
  { "id": 43, "group": "I", "date": "22 Jun 2026", "stadium": "Estadio Nueva York / Nueva Jersey", "a": "Noruega", "b": "Senegal" },
  { "id": 44, "group": "J", "date": "22 Jun 2026", "stadium": "Estadio Bahía de San Francisco", "a": "Jordania", "b": "Argelia" },
  { "id": 45, "group": "K", "date": "23 Jun 2026", "stadium": "Estadio Houston", "a": "Portugal", "b": "Uzbekistán" },
  { "id": 46, "group": "L", "date": "23 Jun 2026", "stadium": "Estadio Boston", "a": "Inglaterra", "b": "Ghana" },
  { "id": 47, "group": "L", "date": "23 Jun 2026", "stadium": "Estadio Toronto", "a": "Panamá", "b": "Croacia" },
  { "id": 48, "group": "K", "date": "23 Jun 2026", "stadium": "Estadio Guadalajara", "a": "Colombia", "b": "RD Congo" },
  { "id": 49, "group": "C", "date": "24 Jun 2026", "stadium": "Estadio Miami", "a": "Escocia", "b": "Brasil" },
  { "id": 50, "group": "C", "date": "24 Jun 2026", "stadium": "Estadio Atlanta", "a": "Marruecos", "b": "Haití" },
  { "id": 51, "group": "B", "date": "24 Jun 2026", "stadium": "Estadio BC Place Vancouver", "a": "Suiza", "b": "Canadá" },
  { "id": 52, "group": "B", "date": "24 Jun 2026", "stadium": "Estadio de Seattle", "a": "Bosnia y Herzegovina", "b": "Catar" },
  { "id": 53, "group": "A", "date": "24 Jun 2026", "stadium": "Estadio Ciudad de México", "a": "República Checa", "b": "México" },
  { "id": 54, "group": "A", "date": "24 Jun 2026", "stadium": "Estadio Monterrey", "a": "Sudáfrica", "b": "Corea del Sur" },
  { "id": 55, "group": "E", "date": "25 Jun 2026", "stadium": "Estadio Filadelfia", "a": "Curazao", "b": "Costa de Marfil" },
  { "id": 56, "group": "E", "date": "25 Jun 2026", "stadium": "Estadio Nueva York / Nueva Jersey", "a": "Ecuador", "b": "Alemania" },
  { "id": 57, "group": "F", "date": "25 Jun 2026", "stadium": "Estadio Dallas", "a": "Japón", "b": "Suecia" },
  { "id": 58, "group": "F", "date": "25 Jun 2026", "stadium": "Estadio Kansas City", "a": "Túnez", "b": "Países Bajos" },
  { "id": 59, "group": "D", "date": "25 Jun 2026", "stadium": "Estadio Los Ángeles", "a": "Turquía", "b": "Estados Unidos" },
  { "id": 60, "group": "D", "date": "25 Jun 2026", "stadium": "Estadio Bahía de San Francisco", "a": "Paraguay", "b": "Australia" },
  { "id": 61, "group": "I", "date": "26 Jun 2026", "stadium": "Estadio Boston", "a": "Noruega", "b": "Francia" },
  { "id": 62, "group": "I", "date": "26 Jun 2026", "stadium": "Estadio Toronto", "a": "Senegal", "b": "Irak" },
  { "id": 63, "group": "H", "date": "26 Jun 2026", "stadium": "Estadio Houston", "a": "Cabo Verde", "b": "Arabia Saudita" },
  { "id": 64, "group": "H", "date": "26 Jun 2026", "stadium": "Estadio Guadalajara", "a": "Uruguay", "b": "España" },
  { "id": 65, "group": "G", "date": "26 Jun 2026", "stadium": "Estadio de Seattle", "a": "Egipto", "b": "RI de Irán" },
  { "id": 66, "group": "G", "date": "26 Jun 2026", "stadium": "Estadio BC Place Vancouver", "a": "Nueva Zelanda", "b": "Bélgica" },
  { "id": 67, "group": "L", "date": "27 Jun 2026", "stadium": "Estadio Nueva York / Nueva Jersey", "a": "Panamá", "b": "Inglaterra" },
  { "id": 68, "group": "L", "date": "27 Jun 2026", "stadium": "Estadio Filadelfia", "a": "Croacia", "b": "Ghana" },
  { "id": 69, "group": "K", "date": "27 Jun 2026", "stadium": "Estadio Miami", "a": "Colombia", "b": "Portugal" },
  { "id": 70, "group": "K", "date": "27 Jun 2026", "stadium": "Estadio Atlanta", "a": "RD Congo", "b": "Uzbekistán" },
  { "id": 71, "group": "J", "date": "27 Jun 2026", "stadium": "Estadio Kansas City", "a": "Argelia", "b": "Austria" },
  { "id": 72, "group": "J", "date": "27 Jun 2026", "stadium": "Estadio Dallas", "a": "Jordania", "b": "Argentina" }
];


// ✅ RESULTADOS REALES
const results = {
  1: { a: 2, b: 0 },
  2: { a: 2, b: 1 },
  3: { a: 1, b: 1 },
  4: { a: 4, b: 1 },
  5: { a: 1, b: 1 },
  6: { a: 1, b: 1 },
  7: { a: 0, b: 1 },
  8: { a: 2, b: 0 },
  9: { a: 7, b: 1 },
  10: { a: 2, b: 2 },
  11: { a: 1, b: 0 },
  12: { a: 5, b: 1 },
  13: { a: 0, b: 0 },
  14: { a: 1, b: 1 },
  15: { a: 1, b: 1 },
  16: { a: 2, b: 2 },
  17: { a: 3, b: 1 },
  18: { a: 1, b: 4 },
  19: { a: 3, b: 0 },
  20: { a: 3, b: 1 },
  21: { a: 1, b: 1 },
  22: { a: 4, b: 2 },
  23: { a: 1, b: 0 },
  24: { a: 1, b: 3 }, 
  25: { a: 1, b: 1 },
  26: { a: 4, b: 1 },
  27: { a: 6, b: 0 },
  28: { a: 1, b: 0 },
  29: { a: 2, b: 0 },
  30: { a: 0, b: 1 },
  31: { a: 3, b: 0 },
  32: { a: 0, b: 1 },
  33: { a: 5, b: 1 },
  34: { a: 2, b: 1 },
  35: { a: 0, b: 0 },
  36: { a: 0, b: 4 },
  37: { a: 4, b: 0 },
  38: { a: 0, b: 0 },
  39: { a: 2, b: 2 },
  40: { a: 1, b: 3 },
  41: { a: 2, b: 0 },
  42: { a: 3, b: 0 },
  43: { a: 3, b: 2 },
  44: { a: 1, b: 2 },
  45: { a: 5, b: 0 },
  46: { a: 0, b: 0 },
  47: { a: 0, b: 1 },
  48: { a: 1, b: 0 },
  49: { a: 0, b: 3 },
  50: { a: 4, b: 2 },
  51: { a: 2, b: 1 },
  52: { a: 3, b: 1 },
  53: { a: 0, b: 3 },
  54: { a: 1, b: 0 },
  55: { a: 0, b: 2 },
  56: { a: 2, b: 1 },
  57: { a: 1, b: 1 },
  58: { a: 1, b: 3 },
  59: { a: 3, b: 2 },
  60: { a: 0, b: 0 },
  61: { a: 1, b: 4 },
  62: { a: 5, b: 0 },
  63: { a: 0, b: 0 },
  64: { a: 0, b: 1 },
  65: { a: 1, b: 1 },
  66: { a: 1, b: 5 },
  67: { a: 0, b: 2 },
  68: { a: 2, b: 1 },
  69: { a: 0, b: 0 },
  70: { a: 3, b: 1 },
  71: { a: 3, b: 3 },
  72: { a: 1, b: 3 },
};

const groups = 'ABCDEFGHIJKL'.split('');
const codes = { 'México':'mx','Sudáfrica':'za','Corea del Sur':'kr','República Checa':'cz','Canadá':'ca','Bosnia y Herzegovina':'ba','Estados Unidos':'us','Paraguay':'py','Catar':'qa','Suiza':'ch','Brasil':'br','Marruecos':'ma','Haití':'ht','Escocia':'gb-sct','Australia':'au','Turquía':'tr','Alemania':'de','Curazao':'cw','Países Bajos':'nl','Japón':'jp','Costa de Marfil':'ci','Ecuador':'ec','Suecia':'se','Túnez':'tn','España':'es','Cabo Verde':'cv','Bélgica':'be','Egipto':'eg','Arabia Saudita':'sa','Uruguay':'uy','RI de Irán':'ir','Nueva Zelanda':'nz','Francia':'fr','Senegal':'sn','Irak':'iq','Noruega':'no','Argentina':'ar','Argelia':'dz','Austria':'at','Jordania':'jo','Portugal':'pt','RD Congo':'cd','Inglaterra':'gb-eng','Croacia':'hr','Ghana':'gh','Panamá':'pa','Uzbekistán':'uz','Colombia':'co' };
const nav = [['Inicio',LayoutDashboard],['Resultados',CalendarDays],['Grupos',Users],['Ranking',Trophy],['Mi pronóstico',ClipboardList],['Estadísticas',ChartBar],['Reglamento',BookOpen]];
const initials = name => String(name || 'Participante').trim().split(/\s+/).slice(0,2).map(n=>n[0]).join('').toUpperCase();
function points(p,r){
  if (!p || !r || !Number.isInteger(p.a) || !Number.isInteger(p.b)) return 0;
  if(p.a===r.a && p.b===r.b) return 3;
  return Math.sign(p.a-p.b)===Math.sign(r.a-r.b)?1:0;
}
function calculateScore(pred={}){
  let total=0, exact=0, winner=0;
  for(const m of matches){const n=points(pred?.[m.id],results[m.id]); total+=n; if(n===3)exact++; if(n===1)winner++;}
  return {total,exact,winner};
}
function standings(group){
  const teams={};
  for(const m of matches.filter(m=>m.group===group)){
    for(const t of [m.a,m.b]) teams[t]??={team:t,pj:0,pg:0,pe:0,pp:0,pts:0,gf:0,gc:0};
    const r=results[m.id]; if(!r)continue;
    const a=teams[m.a], b=teams[m.b]; a.pj++;b.pj++;a.gf+=r.a;a.gc+=r.b;b.gf+=r.b;b.gc+=r.a;
    if(r.a>r.b){a.pg++;a.pts+=3;b.pp++;}else if(r.a<r.b){b.pg++;b.pts+=3;a.pp++;}else{a.pe++;b.pe++;a.pts++;b.pts++;}
  }
  return Object.values(teams).map(t=>({...t,dg:t.gf-t.gc})).sort((a,b)=>b.pts-a.pts||b.dg-a.dg||b.gf-a.gf);
}
function Flag({team,large=false}){return <span aria-hidden="true" className={`fi fi-${codes[team] || 'xx'} ${large?'team-flag':''}`} />;}
function Panel({title,icon:Icon,action,children}){return <section className="panel"><div className="panel-header"><h2 className="panel-title">{Icon&&<Icon/>}{title}</h2>{action}</div>{children}</section>;}
function GroupTabs({group,setGroup}){return <div className="group-tabs" aria-label="Grupos">{groups.map(g=><button key={g} className={`group-tab ${g===group?'active':''}`} aria-pressed={g===group} onClick={()=>setGroup(g)}>{g}</button>)}</div>;}
function MatchCard({m}){const r=results[m.id];return <article className="match-card"><div className="match-header"><span className="match-date">{m.date} · Grupo {m.group}</span><span className="match-status"><span className="status-dot"/>{r?'Finalizado':'Pendiente'}</span></div><div className="match-teams"><div className="match-team"><Flag team={m.a} large/><span className="team-name">{m.a}</span></div><div className="match-score"><span className="score-number">{r?.a??'–'}</span><span className="score-separator">–</span><span className="score-number">{r?.b??'–'}</span></div><div className="match-team"><Flag team={m.b} large/><span className="team-name">{m.b}</span></div></div><div className="match-stadium"><MapPin/>{m.stadium}</div></article>;}
function Standings({group}){return <><div className="table-wrapper"><table className="standings-table"><thead><tr>{['#','Equipo','PJ','PG','PE','PP','GF','GC','DG','PTS'].map(h=><th key={h} scope="col">{h}</th>)}</tr></thead><tbody>{standings(group).map((t,i)=><tr key={t.team} className={i<2?'qualified':''}><td>{i+1}</td><td><span className="standings-team"><Flag team={t.team}/>{t.team}</span></td>{['pj','pg','pe','pp','gf','gc','dg','pts'].map(k=><td className="numeric-cell" key={k}>{t[k]}</td>)}</tr>)}</tbody></table></div><p className="form-help">Orden por puntos, diferencia de gol y goles a favor. No incluye todos los desempates oficiales ni mejores terceros.</p></>;}
function Ranking({rows,limit}){return <div className="table-wrapper"><table className="ranking-table"><thead><tr>{['#','Participante','PTS','Exactos','Aciertos de signo'].map(h=><th key={h} scope="col">{h}</th>)}</tr></thead><tbody>{rows.slice(0,limit??rows.length).map(p=><tr key={p.id}><td className="ranking-position">{p.rank}</td><td><div className="ranking-participant"><span className="ranking-avatar">{initials(p.name)}</span><span className="participant-name">{p.name}</span></div></td><td className="points-value">{p.total}</td><td className="numeric-cell">{p.exact}</td><td className="numeric-cell">{p.winner}</td></tr>)}</tbody></table>{!rows.length&&<p className="empty-state">Sin participantes disponibles.</p>}</div>;}
function Podium({rows}){return <div className="podium">{[1,0,2].map((idx)=>{const p=rows[idx];return p?<div key={p.id} className={`podium-item ${['first','second','third'][p.rank-1]||'third'}`}><div className="podium-avatar">{initials(p.name)}</div><div className="podium-name">{p.name}</div><div className="podium-points">{p.total} pts</div><div className="podium-base">{p.rank}</div></div>:<div key={idx}/>;})}</div>;}
const rules=[['Participantes inscritos','La inscripción ha finalizado. Solo los participantes registrados compiten en la fase de grupos.'],['Pronósticos','Cada participante registró previamente sus marcadores para todos los partidos de la fase de grupos.'],['Sistema de puntuación','Marcador exacto: 3 puntos. Ganador o empate sin marcador exacto: 1 punto. Incorrecto: 0 puntos.'],['Aporte oficial','$50.000 COP por participante, según el reglamento original.'],['Recaudo','La modalidad de recaudo está en discusión: consignación previa o transferencia a los ganadores al finalizar la fase de grupos.'],['Premiación','Según la clasificación final y las condiciones acordadas entre los participantes.'],['Continuidad','Al finalizar la fase de grupos se evaluará la continuidad en las fases eliminatorias.']];
function App(){
 const [page,setPage]=useState('Inicio'); const [group,setGroup]=useState('A'); const [open,setOpen]=useState(false);
 const [theme,setTheme]=useState(()=>{try{return localStorage.getItem('chicken-theme')||'auto';}catch{return 'auto';}});
 const [participants,setParticipants]=useState([]);const [loading,setLoading]=useState(true);const [error,setError]=useState('');
 const [email,setEmail]=useState('');const [selected,setSelected]=useState(null);const [message,setMessage]=useState('');
 useEffect(()=>{const mq=window.matchMedia('(prefers-color-scheme: dark)');const apply=()=>{document.documentElement.dataset.theme=theme==='auto'?(mq.matches?'dark':'light'):theme;};apply();mq.addEventListener('change',apply);try{localStorage.setItem('chicken-theme',theme);}catch{/* storage unavailable */}return()=>mq.removeEventListener('change',apply);},[theme]);
 useEffect(()=>{let active=true;getDocs(collection(db,'predictions')).then(s=>{if(active)setParticipants(s.docs.map(d=>({...d.data(),id:d.id})));}).catch(()=>{if(active)setError('No fue posible cargar los participantes. Verifica la conexión y los permisos de Firebase.');}).finally(()=>{if(active)setLoading(false);});return()=>{active=false;};},[]);
 useEffect(()=>{if(!open)return;const close=e=>{if(e.key==='Escape')setOpen(false);};window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close);},[open]);
 const rows=participants.map(p=>({...p,...calculateScore(p.predictions)})).sort((a,b)=>b.total-a.total||String(a.name).localeCompare(String(b.name),'es')).map((p,i,arr)=>({...p,rank:arr.findIndex(x=>x.total===p.total)+1}));
 const played=matches.filter(m=>results[m.id]).length;
 const go=p=>{setPage(p);setOpen(false);window.scrollTo(0,0);};
 const lookup=e=>{e.preventDefault();const p=rows.find(p=>String(p.email||'').trim().toLowerCase()===email.trim().toLowerCase());setSelected(p||null);setMessage(p?'':'No se encontró un pronóstico para ese correo.');};
 const download=()=>{if(!selected)return;const data=matches.map(m=>({Id:m.id,Partido:`${m.a} vs ${m.b}`,EquipoA:m.a,EquipoB:m.b,PredA:selected.predictions?.[m.id]?.a??'',PredB:selected.predictions?.[m.id]?.b??'',ResultadoA:results[m.id]?.a??'',ResultadoB:results[m.id]?.b??'',Puntos:points(selected.predictions?.[m.id],results[m.id])}));const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,XLSX.utils.json_to_sheet(data),'MiPronostico');XLSX.writeFile(wb,`pronostico_${String(selected.name||'usuario').replace(/[^\p{L}\p{N}_-]/gu,'_')}.xlsx`);};
 const groupTabs=<GroupTabs group={group} setGroup={setGroup}/>;
 const matchList=expanded=><div className={`matches-grid ${expanded?'expanded':''}`}>{matches.filter(m=>m.group===group).map(m=><MatchCard key={m.id} m={m}/>)}</div>;
 const link=(label,p)=><button className="btn-link" onClick={()=>go(p)}>{label} <ChevronRight size={13}/></button>;
 const stats=[['Participantes',loading?'…':error?'—':rows.length,'Inscritos',Users,''],['Partidos disputados',`${played}/${matches.length}`,'Fase de grupos',CalendarDays,'green'],['Puntuación líder',rows.length?`${rows[0].total} pts`:'—',rows.filter(p=>p.rank===1).length>1?'Liderazgo compartido':rows[0]?.name||'Sin datos',Trophy,'gold'],['Grupos',groups.length,'48 selecciones',LayoutDashboard,'neutral']];
 return <div className="app-shell">
 <button className={`sidebar-overlay ${open?'open':''}`} aria-label="Cerrar menú" onClick={()=>setOpen(false)}/>
 <aside id="main-sidebar" className={`sidebar ${open?'open':''}`}><div className="brand"><div className="brand-logo"><Trophy size={24}/></div><div><div className="brand-name">Chicken Mundial</div><div className="brand-subtitle">2026 · Pronósticos</div></div></div><div className="sidebar-label">Competición</div><nav className="sidebar-nav" aria-label="Principal">{nav.map(([label,Icon])=><button key={label} className={`nav-item ${page===label?'active':''}`} aria-current={page===label?'page':undefined} onClick={()=>go(label)}><Icon/>{label}</button>)}</nav><div className="sidebar-footer"><div className="sidebar-divider"/><label className="form-label" htmlFor="theme">Apariencia</label><select id="theme" className="form-input" value={theme} onChange={e=>setTheme(e.target.value)}><option value="auto">Automático</option><option value="light">Claro</option><option value="dark">Oscuro</option></select><div className="sidebar-copyright">Chicken Mundial 2026</div></div></aside>
 <main className="main-content"><header className="topbar"><div className="topbar-left"><button className="icon-button mobile-menu-button" aria-label={open?'Cerrar menú':'Abrir menú'} aria-expanded={open} aria-controls="main-sidebar" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button><div className="breadcrumb"><span>Chicken Mundial</span><ChevronRight size={14}/><span className="breadcrumb-current">{page}</span></div></div><div className="topbar-right"><button className="icon-button" aria-label="Cambiar tema" onClick={()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark')}>{theme==='dark'?<Sun/>:<Moon/>}</button><div className="avatar" title="Chicken Mundial">CM</div></div></header>
 <div className="page-content">{loading&&<div className="loading-state" role="status"><span className="spinner"/>Cargando participantes…</div>}{error&&<div className="alert alert-error" role="alert">{error} <button className="btn btn-secondary" onClick={()=>window.location.reload()}><RefreshCw/> Reintentar</button></div>}
 {page==='Inicio'&&<><section className="hero"><div className="hero-content"><div className="hero-eyebrow">Copa Mundial 2026 · Fase de grupos</div><h1 className="hero-title">Chicken Mundial 2026</h1><p className="hero-description">El torneo de pronósticos entre amigos.</p><div className="host-flags"><Flag team="México"/><Flag team="Estados Unidos"/><Flag team="Canadá"/></div></div><div className="hero-art"><Trophy/></div></section><div className="stats-grid">{stats.map(([label,value,caption,Icon,color])=><article className="stat-card" key={label}><div className="stat-top"><span className="stat-label">{label}</span><span className={`stat-icon ${color}`}><Icon/></span></div><div className="stat-value">{value}</div><div className="stat-caption">{caption}</div>{label==='Partidos disputados'&&<div className="progress-track"><div className="progress-fill" style={{width:`${played/matches.length*100}%`}}/></div>}</article>)}</div><div className="dashboard-grid"><div className="dashboard-column"><Panel title="Clasificación general" icon={Trophy} action={link('Ver ranking','Ranking')}><Podium rows={rows}/><Ranking rows={rows} limit={5}/></Panel></div><div className="dashboard-column"><Panel title="Tabla de posiciones" icon={Users}>{groupTabs}<Standings group={group}/></Panel><Panel title="Resultados oficiales" icon={CalendarDays} action={link('Ver todos','Resultados')}>{matchList(false)}</Panel></div></div><div className="quick-actions">{[['Mi pronóstico','Consulta tus resultados',ClipboardList,'Mi pronóstico'],['Estadísticas','Rendimiento general',ChartBar,'Estadísticas'],['Reglamento','Reglas del torneo',BookOpen,'Reglamento'],['Descargar Excel','Consulta y exporta',Download,'Mi pronóstico']].map(([label,desc,Icon,p])=><button className="quick-action" key={label} onClick={()=>go(p)}><span className="quick-action-icon"><Icon/></span><span className="quick-action-content"><span className="quick-action-title">{label}</span><span className="quick-action-description" style={{display:'block'}}>{desc}</span></span><ChevronRight className="quick-action-arrow"/></button>)}</div></>}
 {page==='Resultados'&&<Panel title="Resultados oficiales" icon={CalendarDays}>{groupTabs}{matchList(true)}</Panel>}
 {page==='Grupos'&&<Panel title={`Tabla de posiciones · Grupo ${group}`} icon={Users}>{groupTabs}<Standings group={group}/></Panel>}
 {page==='Ranking'&&<Panel title="Clasificación general" icon={Trophy}><Podium rows={rows}/><Ranking rows={rows}/><p className="form-help">Los participantes con igual puntuación comparten posición. No se aplica un desempate de premiación.</p></Panel>}
 {page==='Mi pronóstico'&&<Panel title="Mi pronóstico" icon={ClipboardList}><div className="alert alert-info">Inscripciones cerradas. Consulta los pronósticos registrados. El acceso por correo no verifica la identidad del participante.</div><form onSubmit={lookup}><div className="form-group"><label className="form-label" htmlFor="email">Correo registrado</label><input id="email" className="form-input" type="email" required value={email} onChange={e=>{setEmail(e.target.value);setSelected(null);setMessage('');}}/></div><div className="form-actions"><button className="btn btn-primary" disabled={loading||!!error}>Consultar</button></div></form>{message&&<p className="alert alert-error" role="status">{message}</p>}{selected&&<div className="page-section" style={{marginTop:24}}><h2>{selected.name} · {selected.total} pts</h2><div className="form-actions"><button className="btn btn-secondary" onClick={download}><Download/> Descargar Excel</button></div><div className="table-wrapper"><table className="data-table"><thead><tr>{['Partido','Pronóstico','Resultado','Puntos'].map(h=><th key={h}>{h}</th>)}</tr></thead><tbody>{matches.map(m=>{const p=selected.predictions?.[m.id],r=results[m.id],n=points(p,r);return <tr key={m.id}><td>{m.a} – {m.b}</td><td>{p?.a??'–'} : {p?.b??'–'}</td><td>{r?.a??'–'} : {r?.b??'–'}</td><td><span className={`badge ${n===3?'badge-exact':n===1?'badge-winner':'badge-incorrect'}`}>{n}</span></td></tr>;})}</tbody></table></div></div>}</Panel>}
 {page==='Estadísticas'&&<Panel title="Rendimiento de participantes" icon={ChartBar}><div className="chart-bars">{rows.map(p=><div className="chart-row" key={p.id}><span className="chart-label">{p.name}</span><div className="chart-track"><div className="chart-fill" style={{width:`${p.total/(matches.length*3)*100}%`}}/></div><span className="chart-value">{p.total}</span></div>)}</div><p className="form-help">Puntuación sobre un máximo de {matches.length*3} puntos.</p></Panel>}
 {page==='Reglamento'&&<Panel title="Reglamento" icon={BookOpen}><div className="rules-list">{rules.map(([title,body],i)=><details className="accordion" key={title}><summary>{i+1}. {title}<ChevronRight size={16}/></summary><div className="accordion-content">{body}</div></details>)}</div></Panel>}
 <footer className="app-footer"><span>Chicken Mundial 2026</span><span>Fase de grupos · Pronósticos entre amigos</span></footer></div></main></div>;
}
export default App;
