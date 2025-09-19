import React, { useEffect, useState } from "react";
import { assignmentsAPI, agentsAPI } from "../api";
import { Link } from "react-router-dom";
const days = ["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة"];
export default function Calendar(){
  const [week, setWeek] = useState(null);
  const [items, setItems] = useState([]);
  useEffect(()=> {
    assignmentsAPI.week().then(r=>{
      setWeek({start:r.data.weekStart,end:r.data.weekEnd});
      setItems(r.data.items || []);
    });
  },[]);
  const grouped = {}; days.forEach(d=> grouped[d]=[]);
  items.forEach(c=>{ const idx = new Date(c.start_date).getDay(); if(idx<=5) grouped[days[idx]].push(c); });
  return (<div>
    <h2>📅 الأسبوع: {week ? `${week.start} → ${week.end}` : '...'}</h2>
    <div style={{display:'flex', gap:12, marginTop:12}}>
      {days.map(day => (
        <div key={day} style={{flex:1, background:'#fff', padding:12, borderRadius:8}}>
          <h3 style={{marginBottom:8}}>{day}</h3>
          {grouped[day] && grouped[day].length ? grouped[day].map(c => (
            <div key={c.competition_id} style={{padding:8, border:'1px solid #eee', marginBottom:8, borderRadius:6}}>
              <div style={{fontWeight:600}}>{c.title}</div>
              <div style={{fontSize:13, color:'#666'}}><Link to={`/agents/${c.agent_id}`}>{c.agent_name}</Link></div>
              <div style={{marginTop:6}}><small>الحالة: {c.status}</small></div>
            </div>
          )) : <div style={{color:'#888'}}>لا توجد مسابقات</div>}
        </div>
      ))}
    </div>
  </div>);
}
