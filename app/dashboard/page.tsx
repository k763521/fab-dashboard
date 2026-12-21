import { Clock } from "../../components/Clock";
import { KpiCard } from "../../components/KpiCard";
import { LiveLines } from "../../components/LiveLines";
import { mockLines } from "../../data/mock";

export default function DashboardPage() {
  const avgYield = mockLines.reduce((acc, l) => acc + l.yieldRate, 0) / mockLines.length;
  const avgTemp = mockLines.reduce((acc, l) => acc + l.temperature, 0) / mockLines.length;
  const totalAlarms = mockLines.reduce((acc, l) => acc + l.alarms, 0);

  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">라인 운영 대시보드</h1>
          <p className="text-sm text-slate-400">사이드바에서 라인을 눌러 상세로 이동</p>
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