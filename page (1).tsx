"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function Home() {
  const router = useRouter();
  const [joining, setJoining] = useState(false);
  const [note, setNote] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const email = String(f.get("email"));
    const password = String(f.get("password"));
    if (joining) {
      const { error } = await supabase.auth.signUp({
        email, password,
        options: { data: { name: String(f.get("name")) }, emailRedirectTo: location.origin + "/profile" },
      });
      setNote(error ? error.message : "Check your email to confirm your account.");
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) setNote(error.message);
      else router.push("/profile");
    }
  }

  async function forgot() {
    const email = prompt("Your account email");
    if (!email) return;
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: location.origin + "/reset" });
    setNote(error ? error.message : "If that account exists, a reset link is on its way.");
  }

  return (
    <>
      <h1>{joining ? "Create your account" : "Log in to LinkUp"}</h1>
      <form onSubmit={submit}>
        {joining && <input name="name" required maxLength={40} placeholder="Name or artist name" />}
        <input name="email" type="email" required placeholder="Email" />
        <input name="password" type="password" required minLength={8} placeholder="Password" />
        {joining && <label><input type="checkbox" required /> I am 18 or over</label>}
        <button>{joining ? "Create account" : "Log in"}</button>
      </form>
      <p role="status">{note}</p>
      <button onClick={() => { setJoining(!joining); setNote(""); }}>
        {joining ? "I already have an account" : "Create a new account"}
      </button>{" "}
      {!joining && <button onClick={forgot}>Forgot password</button>}
    </>
  );
}
