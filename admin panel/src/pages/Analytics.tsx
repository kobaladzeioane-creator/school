import { BarChart3, Eye, MousePointerClick, Timer } from "lucide-react";
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { StatCard } from "@/components/admin/StatCard";
import { TrafficChart } from "@/components/admin/TrafficChart";

const visitors = [
  { day: "ორშ", visits: 2400, unique: 1800 },
  { day: "სამ", visits: 3100, unique: 2200 },
  { day: "ოთხ", visits: 2800, unique: 2000 },
  { day: "ხუთ", visits: 3900, unique: 2700 },
  { day: "პარ", visits: 4500, unique: 3100 },
  { day: "შაბ", visits: 3700, unique: 2500 },
  { day: "კვი", visits: 3200, unique: 2100 },
];

const devices = [
  { name: "Mobile", value: 5400 },
  { name: "Desktop", value: 3200 },
  { name: "Tablet", value: 980 },
];

const Analytics = () => {
  return (
    <AdminLayout title="ანალიტიკა" subtitle="ღრმა ხედვა შენს მონაცემებში.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="გვერდის ნახვა" value="284K" change={14.3} icon={Eye} iconColor="bg-gradient-primary" />
        <StatCard title="უნიკალური ვიზიტი" value="98.2K" change={9.8} icon={MousePointerClick} iconColor="bg-accent" />
        <StatCard title="საშ. სესია" value="4m 32s" change={2.1} icon={Timer} iconColor="bg-success" />
        <StatCard title="Bounce Rate" value="32.4%" change={-3.5} icon={BarChart3} iconColor="bg-warning" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm lg:col-span-2">
          <h3 className="text-lg font-bold tracking-tight">ვიზიტორები კვირის განმავლობაში</h3>
          <p className="mb-4 text-sm text-muted-foreground">სულ vs უნიკალური</p>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={visitors}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
              <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{
                  background: "hsl(var(--popover))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "0.75rem",
                  fontSize: "12px",
                }}
              />
              <Line type="monotone" dataKey="visits" stroke="hsl(var(--primary))" strokeWidth={2.5} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="unique" stroke="hsl(var(--accent))" strokeWidth={2.5} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <TrafficChart />
      </div>

      <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm">
        <h3 className="text-lg font-bold tracking-tight">მოწყობილობების მიხედვით</h3>
        <p className="mb-4 text-sm text-muted-foreground">სად ნახულობენ შენს საიტს</p>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={devices}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
            <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip
              contentStyle={{
                background: "hsl(var(--popover))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "0.75rem",
                fontSize: "12px",
              }}
            />
            <Bar dataKey="value" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </AdminLayout>
  );
};

export default Analytics;
