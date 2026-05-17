import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const data = [
  { month: "იან", revenue: 4200, orders: 240 },
  { month: "თებ", revenue: 3800, orders: 198 },
  { month: "მარ", revenue: 5100, orders: 305 },
  { month: "აპრ", revenue: 6400, orders: 380 },
  { month: "მაი", revenue: 5900, orders: 350 },
  { month: "ივნ", revenue: 7800, orders: 460 },
  { month: "ივლ", revenue: 8600, orders: 520 },
  { month: "აგვ", revenue: 9400, orders: 580 },
  { month: "სექ", revenue: 8900, orders: 540 },
];

export function RevenueChart() {
  return (
    <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm">
      <div className="mb-6 flex items-start justify-between">
        <div>
          <h3 className="text-lg font-bold tracking-tight">შემოსავლის მიმოხილვა</h3>
          <p className="text-sm text-muted-foreground">ბოლო 9 თვის სტატისტიკა</p>
        </div>
        <div className="flex gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium">
            <span className="h-2 w-2 rounded-full bg-primary" /> შემოსავალი
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium">
            <span className="h-2 w-2 rounded-full bg-accent" /> შეკვეთები
          </span>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.4} />
              <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="ordGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(var(--accent))" stopOpacity={0.3} />
              <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
          <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
          <Tooltip
            contentStyle={{
              background: "hsl(var(--popover))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "0.75rem",
              fontSize: "12px",
            }}
          />
          <Area type="monotone" dataKey="revenue" stroke="hsl(var(--primary))" strokeWidth={2.5} fill="url(#revGrad)" />
          <Area type="monotone" dataKey="orders" stroke="hsl(var(--accent))" strokeWidth={2.5} fill="url(#ordGrad)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
