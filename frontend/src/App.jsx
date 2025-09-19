import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Calendar from "./pages/Calendar";
import AgentProfile from "./pages/AgentProfile";
export default function App(){
  return (
    <div style={{display:'flex',minHeight:'100vh'}}>
      <aside style={{width:220,background:'#0f172a',color:'#fff',padding:16}}>
        <h2>Orca Capitals</h2>
        <nav style={{marginTop:24,display:'flex',flexDirection:'column',gap:8}}>
          <Link to="/" style={{color:'#fff'}}>Dashboard</Link>
          <Link to="/calendar" style={{color:'#fff'}}>Calendar</Link>
        </nav>
      </aside>
      <main style={{flex:1,padding:20}}>
        <Routes>
          <Route path='/' element={<Dashboard/>}/>
          <Route path='/calendar' element={<Calendar/>}/>
          <Route path='/agents/:id' element={<AgentProfile/>}/>
        </Routes>
      </main>
    </div>
  );
}
