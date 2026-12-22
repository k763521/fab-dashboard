import Link from "next/link";
import { Suspense } from "react";
import { prisma } from "../../../../lib/prisma";

async function LineDetailContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const line = await prisma.line.findUnique({
    where: { id: id.toUpperCase() },
  });

  if (!line) {
    return (
      <div className="space-y-4">
        <h1 className="text-xl font-bold">라인을 찾을 수 없어요</h1>
        <Link href="/dashboard" className="text-sm text-blue-400 underline">
          대시보드로 돌아가기
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">{line.name} 상세</h1>
          <p className="text-sm text-slate-400">공정: {line.process}</p>
        </div>
        <Link href="/dashboard" className="rounded-lg border border-slate-700 px-3 py-2 text-sm">
          목록으로
        </Link>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
          <p className="text-xs text-slate-400">수율</p>
          <p className="mt-1 text-2xl font-bold">{line.yieldRate.toFixed(1)}%</p>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
          <p className="text-xs text-slate-400">온도</p>
          <p className="mt-1 text-2xl font-bold">{line.temperature.toFixed(1)}°C</p>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
          <p className="text-xs text-slate-400">알람</p>
          <p className="mt-1 text-2xl font-bold text-orange-400">{line.alarms}건</p>
        </div>
      </div>
    </div>
  );
}

export default function LineDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="max-w-2xl space-y-6">
          <div className="h-14 animate-pulse rounded-xl border border-slate-800 bg-slate-900" />
          <div className="grid grid-cols-3 gap-4">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-24 animate-pulse rounded-xl border border-slate-800 bg-slate-900" />
            ))}
          </div>
        </div>
      }
    >
      <LineDetailContent params={params} />
    </Suspense>
  );
}
