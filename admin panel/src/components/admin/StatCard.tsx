import { LucideIcon, TrendingDown, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string;
  change: number;
  icon: LucideIcon;
  iconColor?: string;
}

export function StatCard({ title, value, change, icon: Icon, iconColor = "bg-gradient-primary" }: StatCardProps) {
  const positive = change >= 0;
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-border/60 bg-gradient-card p-6 shadow-sm transition-smooth hover:-translate-y-0.5 hover:shadow-glow-lg">
      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-primary opacity-0 blur-3xl transition-smooth group-hover:opacity-20" />
      <div className="relative flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="text-3xl font-bold tracking-tight">{value}</p>
          <div className="flex items-center gap-1.5">
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold",
                positive ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"
              )}
            >
              {positive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
              {Math.abs(change)}%
            </span>
            <span className="text-xs text-muted-foreground">წინა თვესთან</span>
          </div>
        </div>
        <div className={cn("flex h-12 w-12 items-center justify-center rounded-xl shadow-md", iconColor)}>
          <Icon className="h-6 w-6 text-primary-foreground" />
        </div>
      </div>
    </div>
  );
}
