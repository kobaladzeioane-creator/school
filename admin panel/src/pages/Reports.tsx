import { Download, FileText, FileBarChart, FileSpreadsheet, Calendar } from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const reports = [
  { name: "გაყიდვების ანგარიში — აპრილი", type: "PDF", size: "2.4 MB", date: "2024-04-15", icon: FileBarChart, color: "bg-gradient-primary" },
  { name: "მომხმარებლების ანალიზი Q1", type: "XLSX", size: "1.8 MB", date: "2024-04-10", icon: FileSpreadsheet, color: "bg-success" },
  { name: "ფინანსური ანგარიში — მარტი", type: "PDF", size: "3.1 MB", date: "2024-04-01", icon: FileText, color: "bg-accent" },
  { name: "ტრაფიკის ანგარიში", type: "CSV", size: "890 KB", date: "2024-03-28", icon: FileSpreadsheet, color: "bg-info" },
  { name: "შეკვეთების შეჯამება", type: "PDF", size: "1.2 MB", date: "2024-03-20", icon: FileBarChart, color: "bg-warning" },
];

const Reports = () => {
  return (
    <AdminLayout title="ანგარიშები" subtitle="ჩამოტვირთე და დააგენერირე ანგარიშები.">
      <div className="grid gap-4 md:grid-cols-3">
        {[
          { title: "თვის ანგარიში", desc: "გაყიდვები, შეკვეთები, შემოსავალი", icon: FileBarChart },
          { title: "მომხმარებლების ანგარიში", desc: "აქტივობა, რეგისტრაციები", icon: FileText },
          { title: "ფინანსური ანგარიში", desc: "შემოსავალი, გასავალი, მოგება", icon: FileSpreadsheet },
        ].map((c) => (
          <div key={c.title} className="group rounded-2xl border border-border/60 bg-gradient-card p-6 shadow-sm transition-smooth hover:-translate-y-0.5 hover:shadow-glow-lg">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-primary shadow-md">
              <c.icon className="h-6 w-6 text-primary-foreground" />
            </div>
            <h3 className="font-bold tracking-tight">{c.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{c.desc}</p>
            <Button size="sm" className="mt-4 w-full bg-gradient-primary hover:opacity-90">
              დააგენერირე
            </Button>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-border/60 bg-card shadow-sm">
        <div className="flex items-center justify-between border-b border-border/60 p-6">
          <div>
            <h3 className="text-lg font-bold tracking-tight">ისტორია</h3>
            <p className="text-sm text-muted-foreground">ბოლო დაგენერირებული ანგარიშები</p>
          </div>
          <Button variant="outline" size="sm" className="gap-2">
            <Calendar className="h-4 w-4" /> ფილტრი
          </Button>
        </div>
        <div className="divide-y divide-border/40">
          {reports.map((r) => (
            <div key={r.name} className="flex items-center gap-4 p-6 transition-smooth hover:bg-secondary/40">
              <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl shadow-md ${r.color}`}>
                <r.icon className="h-5 w-5 text-primary-foreground" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{r.name}</p>
                <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
                  <Badge variant="outline" className="font-mono">{r.type}</Badge>
                  <span>{r.size}</span>
                  <span>•</span>
                  <span>{r.date}</span>
                </div>
              </div>
              <Button variant="ghost" size="icon" className="shrink-0">
                <Download className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
};

export default Reports;
