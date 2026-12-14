"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createClient, SUPABASE_URL, SUPABASE_ANON_KEY } from "@/lib/supabase/client";
import { emptyWorkspace, SHARED_WORKSPACE_ID, STORAGE_KEY, WorkspaceData } from "@/lib/workspace-types";
import { sampleData } from "@/lib/sample-data";

const hasSupabase = () => Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function normaliseWorkspace(next: WorkspaceData): WorkspaceData {
  return { tasks: next.tasks.map(item => ({ ...item, id: uuid.test(item.id) ? item.id : crypto.randomUUID() })), events: next.events.map(item => ({ ...item, id: uuid.test(item.id) ? item.id : crypto.randomUUID() })), routines: next.routines.map(item => ({ ...item, id: uuid.test(item.id) ? item.id : crypto.randomUUID() })), notes: next.notes.map(item => ({ ...item, id: uuid.test(item.id) ? item.id : crypto.randomUUID() })) };
}
async function syncRemote(supabase: ReturnType<typeof createClient>, next: WorkspaceData) {
  const rows = { tasks: next.tasks, calendar_events: next.events, routines: next.routines, quick_notes: next.notes } as const;
  await Promise.all(Object.entries(rows).map(async ([table, values]) => {
    const deleted = await supabase.from(table).delete().eq("workspace_id", SHARED_WORKSPACE_ID);
    if (deleted.error) throw deleted.error;
    if (values.length) { const inserted = await supabase.from(table).insert(values.map((value) => ({ ...value, workspace_id: SHARED_WORKSPACE_ID, user_id: null }))); if (inserted.error) throw inserted.error; }
  }));
}

export function useWorkspaceData() {
  const [data, setData] = useState<WorkspaceData>(emptyWorkspace);
  const [ready, setReady] = useState(false);
  const lastWrite = useRef(0);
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
      const [tasks, events, routines, notes] = await Promise.all([
        supabase.from("tasks").select("*").eq("workspace_id", SHARED_WORKSPACE_ID).order("created_at", { ascending: true }),
        supabase.from("calendar_events").select("*").eq("workspace_id", SHARED_WORKSPACE_ID).order("starts_at", { ascending: true }),
        supabase.from("routines").select("*").eq("workspace_id", SHARED_WORKSPACE_ID).order("created_at", { ascending: true }),
        supabase.from("quick_notes").select("*").eq("workspace_id", SHARED_WORKSPACE_ID).order("updated_at", { ascending: false }),
      ]);
      const remoteHasData = Boolean(tasks.data?.length || events.data?.length || routines.data?.length || notes.data?.length);
      const remoteHasError = Boolean(tasks.error || events.error || routines.error || notes.error);
      // Keep the browser copy when the project has not received the migration yet,
      // or when a write failed. This prevents a refresh from appearing to erase data.
      const remote = { tasks: tasks.data ?? [], events: events.data ?? [], routines: routines.data ?? [], notes: notes.data ?? [] };
      if (hadLocalData && !remoteHasError) {
        const merge = <T extends { id: string }>(localItems: T[], remoteItems: T[]) => [...localItems, ...remoteItems.filter(remoteItem => !localItems.some(localItem => localItem.id === remoteItem.id))];
        local = normaliseWorkspace({ tasks: merge(local.tasks, remote.tasks), events: merge(local.events, remote.events), routines: merge(local.routines, remote.routines), notes: merge(local.notes, remote.notes) });
        try { await syncRemote(supabase, local); localStorage.setItem(STORAGE_KEY, JSON.stringify(local)); } catch (error) { console.error("Workspace sync failed", error); }
      }
      if (active) { setData(!hadLocalData && remoteHasData && !remoteHasError ? remote : local); setReady(true); }
    };
    load(); return () => { active = false; };
  }, []);
  useEffect(() => {
    if (!ready || !hasSupabase()) return;
    const refresh = async () => { if (Date.now() - lastWrite.current < 3000) return; const supabase = createClient(); const [tasks, events, routines, notes] = await Promise.all([supabase.from("tasks").select("*").eq("workspace_id", SHARED_WORKSPACE_ID).order("created_at", { ascending: true }), supabase.from("calendar_events").select("*").eq("workspace_id", SHARED_WORKSPACE_ID).order("starts_at", { ascending: true }), supabase.from("routines").select("*").eq("workspace_id", SHARED_WORKSPACE_ID).order("created_at", { ascending: true }), supabase.from("quick_notes").select("*").eq("workspace_id", SHARED_WORKSPACE_ID).order("updated_at", { ascending: false })]); if (tasks.error || events.error || routines.error || notes.error) return; const next = { tasks: tasks.data ?? [], events: events.data ?? [], routines: routines.data ?? [], notes: notes.data ?? [] }; setData(next); localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); };
    const timer = window.setInterval(refresh, 5000); window.addEventListener("focus", refresh); return () => { window.clearInterval(timer); window.removeEventListener("focus", refresh); };
  }, [ready]);
  const save = useCallback(async (next: WorkspaceData) => {
    const normalised = normaliseWorkspace(next); lastWrite.current = Date.now(); setData(normalised); localStorage.setItem(STORAGE_KEY, JSON.stringify(normalised));
    if (!hasSupabase()) return;
    const supabase = createClient();
    try { await syncRemote(supabase, normalised); } catch (error) { console.error("Workspace sync failed", error); }
  }, []);
  return { data, ready, save };
}
