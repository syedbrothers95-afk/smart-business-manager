import { redirect } from "next/navigation";
import "./dashboard.css";
import { createClient } from "@/lib/supabase/server";
import { Activity, ArrowDownRight, ArrowUpRight, Boxes, CircleDollarSign, CreditCard, LayoutDashboard, LogOut, Package, Settings, Users, Wallet } from "lucide-react";

const nav = [{label:"Overview",icon:LayoutDashboard,active:true},{label:"Sales",icon:CircleDollarSign},{label:"Expenses",icon:Wallet},{label:"Inventory",icon:Boxes},{label:"Customers",icon:Users},{label:"Purchases",icon:Package},{label:"Payments",icon:CreditCard},{label:"Settings",icon:Settings}];

export default async function Dashboard() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/");
  async function signOut() { "use server"; const client = await createClient(); await client.auth.signOut(); redirect("/"); }
  const name = user.user_metadata?.full_name || user.email?.split("@")[0] || "Business owner";
  return <main className="dash-shell">
    <aside className="sidebar">
      <div className="side-brand"><span>SB</span><b>SMART BUSINESS<small>MANAGER</small></b></div>
      <div className="workspace"><span className="workspace-dot"/> MY WORKSPACE <span className="chev">⌄</span></div>
      <nav>{nav.map(item=><div key={item.label} className={item.active?"nav-item active":"nav-item"}><item.icon size={17}/>{item.label}</div>)}</nav>
      <div className="side-bottom"><div className="plan-tag">FREE WORKSPACE <span>•</span></div><div className="user-mini"><div className="avatar">{String(name).slice(0,1).toUpperCase()}</div><div><b>{name}</b><small>{user.email}</small></div></div><form action={signOut}><button className="logout"><LogOut size={15}/> Sign out</button></form></div>
    </aside>
    <section className="dash-main">
      <header className="dash-top"><div><span className="crumb">WORKSPACE /</span> OVERVIEW</div><div className="top-right"><span className="status-dot"/> All systems normal <div className="avatar gold">{String(name).slice(0,1).toUpperCase()}</div></div></header>
      <div className="dash-content">
        <div className="welcome"><div><div className="auth-kicker">BUSINESS AT A GLANCE</div><h1>Good to see you, {name}.</h1><p>Your workspace is ready. Let’s get your business organised.</p></div><div className="date-chip">{new Intl.DateTimeFormat("en",{dateStyle:"full"}).format(new Date())}</div></div>
        <div className="setup-banner"><div className="setup-icon"><Activity/></div><div><b>Set up your business profile</b><p>Add your business name, currency and details to personalise your workspace.</p></div><span className="setup-arrow">→</span></div>
        <div className="section-heading"><div><h2>Financial snapshot</h2><p>Your key numbers will appear here as you record transactions.</p></div><span className="period">THIS MONTH⌄</span></div>
        <div className="metric-grid">{[{label:"Total revenue",value:"—",icon:ArrowUpRight,desc:"No sales recorded yet"},{label:"Total expenses",value:"—",icon:ArrowDownRight,desc:"No expenses recorded yet"},{label:"Net profit",value:"—",icon:CircleDollarSign,desc:"Awaiting transactions"},{label:"Cash balance",value:"—",icon:Wallet,desc:"No payments recorded"}].map(m=><article className="metric" key={m.label}><div className="metric-head">{m.label}<m.icon size={17}/></div><strong>{m.value}</strong><small>{m.desc}</small></article>)}</div>
        <div className="empty-grid"><article className="panel"><div className="panel-title"><div><h3>Revenue overview</h3><p>Sales performance over time</p></div><span>MONTHLY</span></div><div className="empty-chart"><div className="chart-lines"><i/><i/><i/><i/></div><div className="chart-message"><Activity size={23}/><b>Your chart will grow here</b><small>Record your first sale to see business trends.</small></div></div></article><article className="panel"><div className="panel-title"><div><h3>Quick start</h3><p>Build your business workspace</p></div></div><div className="quick-list"><div><span>01</span><b>Complete business profile</b><small>Set currency and business details</small></div><div><span>02</span><b>Add your first product</b><small>Start tracking stock and pricing</small></div><div><span>03</span><b>Record your first sale</b><small>See revenue and profit insights</small></div></div></article></div>
        <p className="dash-note">Smart Business Manager · Your numbers, organised.</p>
      </div>
    </section>
  </main>;
}