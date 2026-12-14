export type TaskCategory = "personal" | "work";
export type Task = { id: string; title: string; category: TaskCategory; completed: boolean; due_date: string | null; due_time: string | null; created_at?: string };
export type CalendarEvent = { id: string; title: string; details: string; location?: string; starts_at: string; ends_at: string | null; created_at?: string };
export type Routine = { id: string; title: string; period: string; completed: boolean; created_at?: string };
export type Note = { id: string; body: string; created_at?: string; updated_at?: string };

export const STORAGE_KEY = "get-that-done-phase-2a";
export const SHARED_WORKSPACE_ID = "get-that-done-shared";
export type WorkspaceData = { tasks: Task[]; events: CalendarEvent[]; routines: Routine[]; notes: Note[] };
export const emptyWorkspace: WorkspaceData = { tasks: [], events: [], routines: [], notes: [] };
