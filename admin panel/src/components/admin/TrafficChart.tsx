import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";

const data = [
  { name: "Direct", value: 42, color: "hsl(var(--primary))" },
  { name: "Social", value: 28, color: "hsl(var(--accent))" },
  { name: "Search", value: 20, color: "hsl(var(--primary-glow))" },
  { name: "Referral", value: 10, color: "hsl(var(--warning))" },
];

export function TrafficChart() {
  const total = data.reduce((s, d) => s + d.value, 0);
  return (
    <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm">
      <h3 className="text-lg font-bold tracking-tight">ტრაფიკის წყარო</h3>
      <p className="mb-4 text-sm text-muted-foreground">სად მოდის მომხმარებლები</p>
      <div className="relative">
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie data={data} dataKey="value" innerRadius={60} outerRadius={85} paddingAngle={3} stroke="none">
              {data.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <p className="text-2xl font-bold">{total}K</p>
          <p className="text-xs text-muted-foreground">სულ ვიზიტი</p>
        </div>
      </div>
      <div className="mt-4 space-y-2">
        {data.map((d) => (
          <div key={d.name} className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: d.color }} />
              <span className="text-muted-foreground">{d.name}</span>
            </span>
            <span className="font-semibold">{d.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
