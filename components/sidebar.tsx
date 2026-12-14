"use client";

import Link from "next/link";
import { BookOpen, CalendarDays, CheckSquare, CheckCheck, CircleDollarSign, Dumbbell, Home, House, PenLine, Settings, Sparkles, Target, X } from "lucide-react";

const items = [
  { label: "Overview", href: "/", icon: Home, color: "text-plum" },
  { label: "Goals", href: "/goals", icon: Target, color: "text-plum" },
  { label: "Tasks", href: "/tasks", icon: CheckSquare, color: "text-mauve" },
  { label: "Calendar", href: "/calendar", icon: CalendarDays, color: "text-sky-700" },
  { label: "Habits", href: "/habits", icon: Sparkles, color: "text-emerald-700" },
  { label: "Finances", href: "/finances", icon: CircleDollarSign, color: "text-rose-700" },
  { label: "Academics", href: "/academics", icon: BookOpen, color: "text-sky-700" },
  { label: "Fitness", href: "/fitness", icon: Dumbbell, color: "text-emerald-700" },
  { label: "First Home", href: "/first-home", icon: House, color: "text-amber-700" },
  { label: "Content", href: "/content", icon: PenLine, color: "text-orange-700" },
];

export function Brand() {
  return <div className="flex items-center gap-3"><div className="grid h-11 w-11 place-items-center rounded-[17px] bg-ivory text-berry shadow-sm"><CheckCheck size={23} strokeWidth={2.5} /></div><div><div className="display text-xl font-extrabold tracking-tight text-berry">get that done<span className="text-rose">.</span></div><div className="text-[10px] font-semibold uppercase tracking-[.13em] text-berry/70">your space · your progress</div></div></div>;
}

export function Sidebar({ mobile = false, onClose }: { mobile?: boolean; onClose?: () => void }) {
  return <aside className={`${mobile ? "fixed inset-y-0 left-0 z-40 w-[290px] shadow-2xl" : "hidden w-[270px] shrink-0 lg:block"} bg-cream px-5 py-7 lg:border-r lg:border-berry/10`}><div className="flex items-start justify-between"><Brand />{mobile && <button aria-label="Close menu" onClick={onClose} className="grid h-11 w-11 place-items-center rounded-xl text-ink/70 hover:bg-blush"><X size={20} /></button>}</div><div className="mt-8 flex items-center gap-3 rounded-2xl bg-white/70 p-3"><div className="grid h-10 w-10 place-items-center rounded-full bg-blush text-berry">F</div><div className="min-w-0"><p className="truncate text-sm font-bold text-ink">Fatin’s space</p><p className="text-xs text-muted">ready when you are</p></div><Sparkles size={15} className="ml-auto text-rose" /></div><div className="mt-8 px-3 text-[11px] font-bold uppercase tracking-[.16em] text-muted">Your workspace</div><nav className="nav-scroll mt-3 max-h-[calc(100vh-390px)] space-y-1 overflow-y-auto pr-1">{items.map(({ label, href, icon: Icon, color }, index) => <Link key={label} href={href} onClick={onClose} className={`flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-semibold transition ${index === 0 ? "bg-blush text-ink shadow-sm" : "text-ink/75 hover:bg-white/75 hover:text-ink"}`}><Icon size={18} className={index === 0 ? "text-berry" : color} strokeWidth={index === 0 ? 2.4 : 2} />{label}{index > 7 && <span className="ml-auto rounded-full bg-white/80 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-muted">soon</span>}</Link>)}</nav><div className="mt-5 border-t border-berry/15 pt-4"><Link href="/settings" onClick={onClose} className="flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-semibold text-ink/75 transition hover:bg-white/75 hover:text-ink"><Settings size={18} />Settings</Link></div><div className="mt-5 rounded-2xl bg-rose p-4 text-berry shadow-sm"><div className="mb-3 grid h-8 w-8 place-items-center rounded-xl bg-ivory/70"><CheckCheck size={16} /></div><p className="display text-sm font-bold leading-snug">One thing<br />at a time.</p><p className="mt-2 text-xs leading-relaxed text-berry/75">Small wins add up.</p></div></aside>;
}
