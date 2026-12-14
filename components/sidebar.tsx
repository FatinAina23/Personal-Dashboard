"use client";

import Link from "next/link";
import { BookOpen, CalendarDays, CheckCheck, CheckSquare, CircleDollarSign, Dumbbell, House, LayoutDashboard, LogOut, NotebookPen, PenLine, Settings, Sparkles, Target, Plane, X } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

const groups = [
  { label: "Home", items: [{ label: "Home", href: "/", icon: LayoutDashboard }] },
  { label: "My Planner", items: [{ label: "To-do List", href: "/tasks", icon: CheckSquare }, { label: "Calendar", href: "/calendar", icon: CalendarDays }, { label: "Goals & Projects", href: "/goals", icon: Target }, { label: "Habits & Routines", href: "/habits", icon: Sparkles }] },
  { label: "My Life", items: [{ label: "Finances", href: "/finances", icon: CircleDollarSign }, { label: "First Home", href: "/first-home", icon: House }, { label: "Fitness & Health", href: "/fitness", icon: Dumbbell }, { label: "Academic Journey", href: "/academics", icon: BookOpen }, { label: "Content Studio", href: "/content", icon: PenLine }, { label: "Travel & Wishlist", href: "/travel-wishlist", icon: Plane }] },
  { label: "My Personal Space", items: [{ label: "Journal & Notes", href: "/journal-notes", icon: NotebookPen }, { label: "Monthly Reflection", href: "/monthly-reflection", icon: NotebookPen }, { label: "Yearly Recap", href: "/yearly-recap", icon: CheckCheck }] },
];

export function Brand() {
  return <div className="flex items-center gap-3"><div className="grid h-11 w-11 place-items-center rounded-[17px] bg-white text-deep-red shadow-sm"><CheckCheck size={23} strokeWidth={2.5} /></div><div><div className="display text-xl font-extrabold tracking-tight text-deep-red">get that done<span className="text-deep-red">.</span></div><div className="text-[10px] font-semibold uppercase tracking-[.13em] text-muted-cocoa">your space · your progress</div></div></div>;
}

export function Sidebar({ mobile = false, onClose }: { mobile?: boolean; onClose?: () => void }) {
  const signOut = async () => { await createClient().auth.signOut(); onClose?.(); };
  return <aside className={`${mobile ? "fixed inset-y-0 left-0 z-40 w-[290px] shadow-2xl" : "hidden w-[270px] shrink-0 lg:block"} flex max-h-screen flex-col bg-butter-cream px-5 py-7`}><div className="flex items-start justify-between"><Brand />{mobile && <button aria-label="Close menu" onClick={onClose} className="grid h-11 w-11 place-items-center rounded-xl text-dark-cocoa/70 hover:bg-white"><X size={20} /></button>}</div><nav className="nav-scroll mt-9 flex-1 space-y-6 overflow-y-auto pr-1">{groups.map((group) => <section key={group.label}><p className="px-3 text-[10px] font-bold uppercase tracking-[.16em] text-muted-cocoa">{group.label}</p><div className="mt-2 space-y-1">{group.items.map(({ label, href, icon: Icon }) => <Link key={label} href={href} onClick={onClose} className={`flex min-h-10 items-center gap-3 rounded-xl px-3 text-sm font-semibold transition ${label === "Home" ? "bg-deep-red text-white shadow-sm" : "text-dark-cocoa hover:bg-white/75 hover:text-deep-red"}`}><Icon size={17} strokeWidth={label === "Home" ? 2.5 : 2} />{label}</Link>)}</div></section>)}</nav><div className="border-t border-deep-red/15 pt-4"><Link href="/settings" onClick={onClose} className="flex min-h-10 items-center gap-3 rounded-xl px-3 text-sm font-semibold text-dark-cocoa hover:bg-white/75 hover:text-deep-red"><Settings size={17} />Account</Link><button onClick={signOut} className="mt-1 flex min-h-10 w-full items-center gap-3 rounded-xl px-3 text-sm font-semibold text-dark-cocoa hover:bg-white/75 hover:text-deep-red"><LogOut size={17} />Sign out</button></div></aside>;
}
