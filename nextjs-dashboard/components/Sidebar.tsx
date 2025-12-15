'use client';

import { Home, Inbox, FileText, Rocket, BookOpen, Settings } from "lucide-react";
import Link from "next/link";
import { useTheme } from "next-themes";

const items = [
  { icon: Home, label: "Dashboard", href: "#" },
  { icon: Inbox, label: "Inbox", href: "#" },
  { icon: FileText, label: "Drafts", href: "#" },
  { icon: Rocket, label: "Campaigns", href: "#" },
  { icon: BookOpen, label: "Playbooks", href: "#" },
  { icon: Settings, label: "Settings", href: "#" }
];

export default function Sidebar() {
  const { theme, setTheme } = useTheme();

  return (
    <aside className="w-60 shrink-0 rounded-2xl bg-sidebar text-white p-3 flex flex-col gap-2">
      <div className="flex items-center gap-2 p-3">
        <div className="size-8 rounded-xl bg-white/10 grid place-items-center font-bold">A</div>
        <div className="font-semibold">TEST</div>
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="ml-auto text-xs bg-white/10 hover:bg-white/20 px-2 py-1 rounded-lg"
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? 'Light' : 'Dark'}
        </button>
      </div>
      {items.map(({icon:Icon,label,href}) => (
        <Link key={label} href={href} className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-white/10">
          <Icon size={18} />
          <span className="text-sm">{label}</span>
        </Link>
      ))}
      <div className="mt-auto text-xs opacity-80 px-3 py-3">AURA<br/>Analyzing your leads…</div>
    </aside>
  );
}
