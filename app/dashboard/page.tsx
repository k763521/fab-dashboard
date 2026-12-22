import { Suspense } from "react";
import { Clock } from "../../components/Clock";
import { KpiCard } from "../../components/KpiCard";
import { LiveLines } from "../../components/LiveLines";
import { prisma } from "../../lib/prisma";

async function DashboardData() {
  const lines = await prisma.line.findMany({ orderBy: { id: "asc" } });
  const count = lines.length;
  const avgYield = count > 0 ? lines.reduce((acc, l) => acc + l.yieldRate, 0) / count : 0;
  const avgTemp = count > 0 ? lines.reduce((acc, l) => acc + l.temperature, 0) / count : 0;
  const totalAlarms = lines.reduce((acc, l) => acc + l.alarms, 0);

  return (
    <>
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <KpiCard title="평균 수율" value={`${avgYield.toFixed(1)}%`} sub="목표 95.0%" />
        <KpiCard title="평균 온도" value={`${avgTemp.toFixed(1)}°C`} sub="정상 22~25°C" />
        <KpiCard title="활성 알람" value={`${totalAlarms}건`} sub={`${count}개 라인 합계`} />
      </section>

      <LiveLines lines={lines} />
    </>
  );
}

function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-24 animate-pulse rounded-xl border border-slate-800 bg-slate-900" />
        ))}
      </div>
      <div className="h-48 animate-pulse rounded-xl border border-slate-800 bg-slate-900" />
    </div>
  );
}

export default function DashboardPage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">라인 운영 대시보드</h1>
          <p className="text-sm text-slate-400">사이드바에서 라인을 눌러 상세로 이동</p>
        </div>
        <Clock />
      </header>

      <Suspense fallback={<DashboardSkeleton />}>
        <DashboardData />
      </Suspense>
    </main>
  );
}
