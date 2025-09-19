import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { agentsAPI, competitionsAPI, assignmentsAPI } from "../api";
export default function AgentProfile(){
  const { id } = useParams();
  const [agent, setAgent] = useState(null);
  const [comps, setComps] = useState([]);
  async function load(){
    const a = await agentsAPI.get(id); setAgent(a.data);
    const c = await competitionsAPI.listByAgent(id); setComps(c.data);
  }
  useEffect(()=>{ load(); },[id]);
  async function generate(){
    const res = await assignmentsAPI.generateForAgent({ agent_id: parseInt(id) });
    await load();
    alert("تم إنشاء مسابقة: " + res.data.title + " بتاريخ " + res.data.start_date);
  }
  return (<div>{!agent ? <p>تحميل...</p> : (<div>
    <h2>{agent.name} — #{agent.agency_number}</h2>
    <p>النوع: {agent.type} — {agent.rank} — رصيد: {agent.balance}$</p>
    <div style={{marginTop:16}}><button onClick={generate} style={{padding:'8px 12px', background:'#0ea5a4', color:'#fff', borderRadius:6}}>Generate مسابقة</button></div>
    <h3 style={{marginTop:20}}>مسابقات الوكيل</h3>
    {comps.length===0 ? <p>لا توجد مسابقات</p> : comps.map(c=>(
      <div key={c.competition_id} style={{padding:10,border:'1px solid #eee', marginBottom:8}}>
        <div style={{fontWeight:600}}>{c.title}</div>
        <div>من: {c.start_date} إلى {c.end_date}</div>
        <div>الحالة: {c.status}</div>
      </div>
    ))}
  </div>)}</div>);
}
