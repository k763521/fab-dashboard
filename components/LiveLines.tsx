import { FabLine } from "@/data/mock";

export function LiveLines({ lines }: { lines: FabLine[] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-900">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-slate-800 bg-slate-950/60 text-xs text-slate-400">
          <tr>
            <th className="px-4 py-3">라인</th>
            <th className="px-4 py-3">공정</th>
            <th className="px-4 py-3 text-right">수율</th>
            <th className="px-4 py-3 text-right">온도</th>
            <th className="px-4 py-3 text-right">알람</th>
          </tr>
        </thead>
        <tbody>
          {lines.map((line) => (
            <tr
              key={line.id}
              className={`border-b border-slate-800/70 last:border-none ${
                line.alarms > 0 ? "bg-orange-500/10" : ""
              }`}
            >
              <td className="px-4 py-3 font-semibold text-white">{line.name}</td>
              <td className="px-4 py-3 text-slate-300">{line.process}</td>
              <td className="px-4 py-3 text-right text-slate-200">{line.yieldRate.toFixed(1)}%</td>
              <td className="px-4 py-3 text-right text-slate-200">{line.temperature.toFixed(1)}°C</td>
              <td className="px-4 py-3 text-right font-medium text-orange-400">{line.alarms}건</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}