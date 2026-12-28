"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function ResetPassword() {
  const [password,setPassword]=useState(""); const [confirm,setConfirm]=useState(""); const [message,setMessage]=useState(""); const [busy,setBusy]=useState(false);
  async function submit(e:React.FormEvent){e.preventDefault();setMessage("");if(password.length<8){setMessage("Password must be at least 8 characters.");return;}if(password!==confirm){setMessage("Passwords do not match.");return;}setBusy(true);try{const {error}=await createClient().auth.updateUser({password});if(error)throw error;setMessage("Password updated. You can now sign in.");}catch(err){setMessage(err instanceof Error?err.message:"Unable to update password.");}finally{setBusy(false);}}
  return <main className="reset-page"><form className="reset-card" onSubmit={submit}><div className="auth-kicker">ACCOUNT SECURITY</div><h1>Choose a new password</h1><p>Use at least 8 characters.</p><label>New password<input type="password" required minLength={8} value={password} onChange={e=>setPassword(e.target.value)}/></label><label>Confirm password<input type="password" required value={confirm} onChange={e=>setConfirm(e.target.value)}/></label><button className="primary" disabled={busy}>{busy?"Updating…":"Update password"}</button>{message&&<div className="notice">{message}</div>}<a href="/">Back to sign in</a></form></main>;
}