"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { ArrowRight, BarChart3, Boxes, ChartNoAxesCombined, CircleDollarSign, LockKeyhole, Mail, ShieldCheck, Wallet } from "lucide-react";

export default function Home() {
  const [mode, setMode] = useState<"login" | "signup" | "reset">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setMessage(""); setBusy(true);
    try {
      const supabase = createClient();
      if (mode === "signup") {
        if (password.length < 8) throw new Error("Use a password with at least 8 characters.");
        const { error } = await supabase.auth.signUp({
          email, password, options: { data: { full_name: name }, emailRedirectTo: location.origin + "/auth/callback" }
        });
        if (error) throw error;
        setMessage("Account request submitted. Check your email to verify your address.");
      } else if (mode === "reset") {
        const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: location.origin + "/auth/reset-password" });
        if (error) throw error;
        setMessage("If the address is registered, a password reset link has been sent.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        location.href = "/dashboard";
      }
    } catch (err) { setMessage(err instanceof Error ? err.message : "Something went wrong."); }
    finally { setBusy(false); }
  }

  async function google() {
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google", options: { redirectTo: location.origin + "/auth/callback" }
      });
      if (error) throw error;
    } catch (err) { setMessage(err instanceof Error ? err.message : "Google sign-in is unavailable."); }
  }

  return <main className="shell">
    <section className="hero">
      <div className="brand"><span className="brand-mark">SB</span><span>SMART BUSINESS<br/><b>MANAGER</b></span></div>
      <div className="hero-copy"><div className="eyebrow"><span/> BUSINESS CLARITY, BUILT IN</div>
        <h1>Know your numbers.<br/><em>Grow with confidence.</em></h1>
        <p>One calm, secure workspace for your sales, stock, expenses and business performance.</p>
        <div className="feature-grid">
          <div><ChartNoAxesCombined/><b>Live insights</b><small>Understand performance</small></div>
          <div><Boxes/><b>Stock control</b><small>Keep inventory in check</small></div>
          <div><Wallet/><b>Cash flow</b><small>Track money movement</small></div>
        </div>
      </div>
      <div className="hero-foot"><ShieldCheck size={16}/> Your business data belongs to you.</div>
    </section>
    <section className="auth-side">
      <div className="auth-card">
        <div className="mobile-brand">SMART BUSINESS MANAGER</div>
        <div className="auth-kicker">YOUR BUSINESS, IN FOCUS</div>
        <h2>{mode === "login" ? "Welcome back" : mode === "signup" ? "Create your account" : "Reset password"}</h2>
        <p className="muted">{mode === "login" ? "Sign in to continue to your workspace." : mode === "signup" ? "Start with a secure business workspace." : "We’ll email you a secure reset link."}</p>
        <form onSubmit={submit}>
          {mode === "signup" && <label>Full name<input required value={name} onChange={e=>setName(e.target.value)} placeholder="Your name"/></label>}
          <label>Email address<div className="input-wrap"><Mail size={17}/><input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@company.com"/></div></label>
          {mode !== "reset" && <label>Password<div className="input-wrap"><LockKeyhole size={17}/><input type="password" required minLength={8} value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 8 characters"/></div></label>}
          {mode === "login" && <div className="form-meta"><span>Secure sign-in</span><button type="button" className="text-button" onClick={()=>setMode("reset")}>Forgot password?</button></div>}
          <button className="primary" disabled={busy}>{busy ? "Please wait…" : mode === "login" ? "Sign in" : mode === "signup" ? "Create account" : "Send reset link"} <ArrowRight size={17}/></button>
        </form>
        {message && <div className="notice" role="status">{message}</div>}
        {mode !== "reset" && <><div className="or"><span/>OR<span/></div><button className="google" onClick={google}><b>G</b> Continue with Google</button></>}
        <div className="switch">{mode === "login" ? "New to Smart Business Manager?" : "Already have an account?"} <button className="text-button" onClick={()=>{setMode(mode === "login" ? "signup" : "login");setMessage("");}}>{mode === "login" ? "Create account" : "Sign in"}</button></div>
        {mode === "reset" && <button className="back" onClick={()=>setMode("login")}>Back to sign in</button>}
        <div className="secure"><ShieldCheck size={15}/> Protected account access</div>
      </div>
      <footer>© {new Date().getFullYear()} Smart Business Manager <span>•</span> Built for better business</footer>
    </section>
  </main>;
}