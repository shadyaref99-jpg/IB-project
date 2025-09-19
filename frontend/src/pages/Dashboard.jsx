import React from "react";
import { assignmentsAPI } from "../api";
export default function Dashboard(){
  async function genWeek(){
    const start = prompt("أدخل بداية الأسبوع (YYYY-MM-DD) أو اتركها فارغة للـ current week:");
    const res = await assignmentsAPI.generateWeek({ startDate: start || undefined, count: 10 });
    alert("تم توليد " + (res.data.created?res.data.created.length:0) + " مسابقات");
  }
  return (<div>
    <h1>Dashboard</h1>
    <div style={{marginTop:20}}>
      <button onClick={genWeek} style={{padding:8, background:'#2563eb', color:'#fff', borderRadius:6}}>توليد 10 مسابقات للأسبوع</button>
    </div>
  </div>);
}
