"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

const roles = ["Artist", "Producer", "Engineer", "Musician", "Event planner", "Promoter", "Podcaster", "Photographer", "Videographer", "Other"];

export default function Profile() {
  const router = useRouter();
  const [p, setP] = useState<{ id: string; name: string; role: string; bio: string } | null>(null);
  const [note, setNote] = useState("Loading…");

  useEffect(() => {
    (async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return router.replace("/");
      const { data, error } = await supabase.from("profiles").select("*").eq("id", session.user.id).single();
      setP(data);
      setNote(error ? error.message : "");
    })();
  }, [router]);

  if (!p) return <p>{note}</p>;

  async function save(e: React.FormEvent) {
    e.preventDefault();
    const { error } = await supabase.from("profiles").update({ name: p!.name, role: p!.role, bio: p!.bio }).eq("id", p!.id);
    setNote(error ? error.message : "Saved.");
  }

  return (
    <>
      <h1>Your profile</h1>
      <form onSubmit={save}>
        <input value={p.name} required maxLength={40} aria-label="Name" onChange={e => setP({ ...p, name: e.target.value })} />
        <select value={p.role} aria-label="Role" onChange={e => setP({ ...p, role: e.target.value })}>
          {roles.map(r => <option key={r}>{r}</option>)}
        </select>
        <textarea value={p.bio} maxLength={500} placeholder="What you make" aria-label="Bio" onChange={e => setP({ ...p, bio: e.target.value })} />
        <button>Save profile</button>
      </form>
      <p role="status">{note}</p>
      <button onClick={async () => { await supabase.auth.signOut(); router.push("/"); }}>Log out</button>
    </>
  );
}
