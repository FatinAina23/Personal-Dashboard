"use client";

import { useCallback, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { emptyWorkspace, STORAGE_KEY, WorkspaceData } from "@/lib/workspace-types";
import { sampleData } from "@/lib/sample-data";

const hasSupabase = () => Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY && !process.env.NEXT_PUBLIC_SUPABASE_URL.includes("your-project"));
async function syncRemote(supabase: ReturnType<typeof createClient>, userId: string, next: WorkspaceData) {
  const rows = { tasks: next.tasks, calendar_events: next.events, routines: next.routines, quick_notes: next.notes } as const;
  await Promise.all(Object.entries(rows).map(async ([table, values]) => {
    await supabase.from(table).delete().eq("user_id", userId);
    if (values.length) await supabase.from(table).insert(values.map((value) => ({ ...value, user_id: userId })));
  }));
}

export function useWorkspaceData() {
  const [data, setData] = useState<WorkspaceData>(emptyWorkspace);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let active = true;
    const load = async () => {
      let local = emptyWorkspace;
      let hadLocalData = false;
      try { const raw = localStorage.getItem(STORAGE_KEY); if (raw) { local = { ...emptyWorkspace, ...JSON.parse(raw) }; hadLocalData = true; } } catch {}
      if (!local.tasks.length && !local.events.length && !local.routines.length && !local.notes.length) {
        local = { tasks: [...sampleData.personalPriorities.map((item, i) => ({ id: `personal-${i}`, title: item.label, category: "personal" as const, completed: false, due_date: null, due_time: item.time })), ...sampleData.workPriorities.map((item, i) => ({ id: `work-${i}`, title: item.label, category: "work" as const, completed: false, due_date: null, due_time: item.time }))], events: sampleData.events.map((item, i) => ({ id: `event-${i}`, title: item.title, details: item.detail, location: "", starts_at: `2026-12-${item.day.padStart(2, "0")}T09:00:00`, ends_at: null })), routines: ["Plan the day", "Stretch", "Take a proper break", "Tidy up", "Prepare for tomorrow"].map((title, i) => ({ id: `routine-${i}`, title, period: i < 2 ? "Morning" : i === 2 ? "Afternoon" : i === 3 ? "Evening" : "Night", completed: false })), notes: [{ id: "note-1", body: "Remember to make space for the things that matter." }] };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(local));
      }
      if (!hasSupabase()) { if (active) { setData(local); setReady(true); } return; }
      const supabase = createClient();
      const { data: auth } = await supabase.auth.getUser();
      if (!auth.user) { if (active) { setData(local); setReady(true); } return; }
      const [tasks, events, routines, notes] = await Promise.all([
        supabase.from("tasks").select("*").order("created_at", { ascending: true }),
        supabase.from("calendar_events").select("*").order("starts_at", { ascending: true }),
        supabase.from("routines").select("*").order("created_at", { ascending: true }),
        supabase.from("quick_notes").select("*").order("updated_at", { ascending: false }),
      ]);
      const remoteHasData = Boolean(tasks.data?.length || events.data?.length || routines.data?.length || notes.data?.length);
      const remoteHasError = Boolean(tasks.error || events.error || routines.error || notes.error);
      // Keep the browser copy when the project has not received the migration yet,
      // or when a write failed. This prevents a refresh from appearing to erase data.
      if (hadLocalData && !remoteHasData && !remoteHasError) await syncRemote(supabase, auth.user.id, local);
      if (active) { setData(!hadLocalData && remoteHasData && !remoteHasError ? { tasks: tasks.data ?? [], events: events.data ?? [], routines: routines.data ?? [], notes: notes.data ?? [] } : local); setReady(true); }
    };
    load(); return () => { active = false; };
  }, []);
  const save = useCallback(async (next: WorkspaceData) => {
    setData(next); localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    if (!hasSupabase()) return;
    const supabase = createClient();
    const { data: auth } = await supabase.auth.getUser();
    if (!auth.user) return;
    await syncRemote(supabase, auth.user.id, next);
  }, []);
  return { data, ready, save };
}
