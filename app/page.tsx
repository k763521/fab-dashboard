import { Clock } from "@/components/Clock";
import { KpiCard } from "@/components/KpiCard";
import { LiveLines } from "@/components/LiveLines";
import { mockLines } from "@/data/mock";

export default function HomePage() {
  const avgYield = mockLines.reduce((acc, l) => acc + l.yieldRate, 0) / mockLines.length;
  const avgTemp = mockLines.reduce((acc, l) => acc + l.temperature, 0) / mockLines.length;
  const totalAlarms = mockLines.reduce((acc, l) => acc + l.alarms, 0);

  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col gap-6 bg-slate-950 px-6 py-10 text-slate-100">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">반도체 공정 대시보드</h1>
          <p className="text-sm text-slate-400">Next.js 2회차 · 목 데이터 첫 화면</p>
        </div>
        <Clock />
      </header>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <KpiCard title="평균 수율" value={`${avgYield.toFixed(1)}%`} sub="목표 95.0%" />
        <KpiCard title="평균 온도" value={`${avgTemp.toFixed(1)}°C`} sub="정상 22~25°C" />
        <KpiCard title="활성 알람" value={`${totalAlarms}건`} sub="4개 라인 합계" />
      </section>

      <LiveLines lines={mockLines} />
    </main>
  );
}