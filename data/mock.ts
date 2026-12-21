export interface FabLine {
  id: string;
  name: string;
  process: string;
  yieldRate: number;
  temperature: number;
  alarms: number;
}

export const mockLines: FabLine[] = [
  { id: "A", name: "Line A", process: "포토", yieldRate: 97.4, temperature: 22.8, alarms: 0 },
  { id: "B", name: "Line B", process: "식각", yieldRate: 95.1, temperature: 24.1, alarms: 1 },
  { id: "C", name: "Line C", process: "증착", yieldRate: 92.6, temperature: 26.3, alarms: 3 },
  { id: "D", name: "Line D", process: "CMP", yieldRate: 96.8, temperature: 23.4, alarms: 0 },
];