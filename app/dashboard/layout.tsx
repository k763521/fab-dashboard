import Link from "next/link";
import { Suspense } from "react";
import { prisma } from "../../lib/prisma";

async function SidebarLines() {
  const lines = await prisma.line.findMany({
    select: { id: true, name: true, process: true },
    orderBy: { id: "asc" },
  });

  return (
    <>
      {lines.map((line) => (
        <Link
          key={line.id}
          href={`/dashboard/lines/${line.id}`}
          className="rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-slate-800"
        >
          {line.name} · {line.process}
        </Link>
      ))}
    </>
  );
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
      <aside className="w-56 shrink-0 border-r border-slate-800 bg-slate-900 p-4">
        <p className="text-xs font-semibold text-slate-400">FAB LINES</p>
        <nav className="mt-3 flex flex-col gap-1">
          <Link
            href="/dashboard"
            className="rounded-lg px-3 py-2 text-sm text-slate-200 hover:bg-slate-800"
          >
            전체 대시보드
          </Link>
          <Suspense fallback={<div className="h-24 animate-pulse rounded-lg bg-slate-800/60" />}>
            <SidebarLines />
          </Suspense>
        </nav>
      </aside>
      <div className="flex-1 p-6">{children}</div>
    </div>
  );
}
