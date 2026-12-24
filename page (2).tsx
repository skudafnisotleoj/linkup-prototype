"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Reset() {
  const [note, setNote] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const password = String(new FormData(e.currentTarget).get("password"));
    const { error } = await supabase.auth.updateUser({ password });
    setNote(error ? error.message : "Password changed.");
  }
  return (
    <form onSubmit={submit}>
      <h1>Choose a new password</h1>
      <input name="password" type="password" required minLength={8} placeholder="New password" />
      <button>Save password</button>
      <p role="status">{note}</p>
    </form>
  );
}
