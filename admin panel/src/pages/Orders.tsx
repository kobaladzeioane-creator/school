import { Package, Truck, CheckCircle2, XCircle, MoreHorizontal, Download } from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { StatCard } from "@/components/admin/StatCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const orders = [
  { id: "#ORD-3421", customer: "ლუკა ბერიძე", product: "Premium Plan", total: "$249.00", status: "delivered", date: "2024-04-15" },
  { id: "#ORD-3420", customer: "ანა გელაშვილი", product: "Starter Pack", total: "$49.00", status: "shipped", date: "2024-04-14" },
  { id: "#ORD-3419", customer: "გიორგი მაისურაძე", product: "Pro Subscription", total: "$129.00", status: "processing", date: "2024-04-14" },
  { id: "#ORD-3418", customer: "მარიამ ჯანელიძე", product: "Enterprise", total: "$899.00", status: "delivered", date: "2024-04-13" },
  { id: "#ORD-3417", customer: "დავით კვარაცხელია", product: "Add-on Pack", total: "$29.00", status: "cancelled", date: "2024-04-12" },
  { id: "#ORD-3416", customer: "ნინო ქარდავა", product: "Premium Plan", total: "$249.00", status: "delivered", date: "2024-04-11" },
  { id: "#ORD-3415", customer: "ვახო ცისკარიძე", product: "Starter Pack", total: "$49.00", status: "shipped", date: "2024-04-10" },
];

const statusStyles: Record<string, string> = {
  delivered: "bg-success/10 text-success border-success/20",
  shipped: "bg-info/10 text-info border-info/20",
  processing: "bg-warning/10 text-warning border-warning/20",
  cancelled: "bg-destructive/10 text-destructive border-destructive/20",
};

const Orders = () => {
  return (
    <AdminLayout title="შეკვეთები" subtitle="ყველა შეკვეთის მართვა და თვალყურის დევნება.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="სულ შეკვეთები" value="3,427" change={8.2} icon={Package} iconColor="bg-gradient-primary" />
        <StatCard title="გზაში" value="248" change={12.4} icon={Truck} iconColor="bg-info" />
        <StatCard title="მიწოდებული" value="2,890" change={6.1} icon={CheckCircle2} iconColor="bg-success" />
        <StatCard title="გაუქმებული" value="89" change={-4.2} icon={XCircle} iconColor="bg-destructive" />
      </div>

      <div className="rounded-2xl border border-border/60 bg-card shadow-sm">
        <div className="flex items-center justify-between border-b border-border/60 p-6">
          <div>
            <h3 className="text-lg font-bold tracking-tight">ბოლო შეკვეთები</h3>
            <p className="text-sm text-muted-foreground">ბოლო 7 დღის შეკვეთები</p>
          </div>
          <Button variant="outline" size="sm" className="gap-2">
            <Download className="h-4 w-4" /> ექსპორტი
          </Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border/60 text-left text-xs uppercase tracking-wider text-muted-foreground">
                <th className="px-6 py-3 font-medium">ID</th>
                <th className="px-6 py-3 font-medium">მომხმარებელი</th>
                <th className="px-6 py-3 font-medium">პროდუქტი</th>
                <th className="px-6 py-3 font-medium">თანხა</th>
                <th className="px-6 py-3 font-medium">სტატუსი</th>
                <th className="px-6 py-3 font-medium">თარიღი</th>
                <th className="px-6 py-3" />
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className="border-b border-border/40 transition-smooth last:border-0 hover:bg-secondary/40">
                  <td className="px-6 py-4 text-sm font-mono font-semibold">{o.id}</td>
                  <td className="px-6 py-4 text-sm">{o.customer}</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{o.product}</td>
                  <td className="px-6 py-4 text-sm font-semibold">{o.total}</td>
                  <td className="px-6 py-4">
                    <Badge variant="outline" className={cn("font-medium capitalize", statusStyles[o.status])}>
                      {o.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{o.date}</td>
                  <td className="px-6 py-4 text-right">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Orders;
