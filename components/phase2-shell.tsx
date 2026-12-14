"use client";
import { useState } from "react";
import type { ReactNode } from "react";
import { Sidebar } from "@/components/sidebar";
import { MoreHorizontal } from "lucide-react";
export function Phase2Shell({ children }: { children: ReactNode }) { const [open, setOpen] = useState(false); return <div className="flex min-h-screen bg-warm-white">{open && <><div onClick={() => setOpen(false)} className="fixed inset-0 z-30 bg-dark-cocoa/25 lg:hidden" /><Sidebar mobile onClose={() => setOpen(false)} /></>}<Sidebar /><main className="min-w-0 flex-1 px-5 py-5 sm:px-8 sm:py-8 lg:px-12"><button onClick={() => setOpen(true)} aria-label="Open menu" className="mb-6 grid h-11 w-11 place-items-center rounded-xl bg-butter-cream text-deep-red lg:hidden"><MoreHorizontal size={21} /></button>{children}</main></div>; }
