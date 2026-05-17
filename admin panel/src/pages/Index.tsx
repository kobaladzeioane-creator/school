import { Activity, DollarSign, ShoppingCart, Users } from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { StatCard } from "@/components/admin/StatCard";
import { RevenueChart } from "@/components/admin/RevenueChart";
import { TrafficChart } from "@/components/admin/TrafficChart";
import { UsersTable } from "@/components/admin/UsersTable";

const Index = () => {
  return (
    <AdminLayout title="გამარჯობა, ნიკა 👋" subtitle="აი რა ხდება შენს ბიზნესში დღეს.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="საერთო შემოსავალი" value="$84,650" change={12.5} icon={DollarSign} iconColor="bg-gradient-primary" />
        <StatCard title="შეკვეთები" value="3,427" change={8.2} icon={ShoppingCart} iconColor="bg-accent" />
        <StatCard title="მომხმარებლები" value="12,840" change={-2.4} icon={Users} iconColor="bg-warning" />
        <StatCard title="აქტიური სესიები" value="1,294" change={18.7} icon={Activity} iconColor="bg-success" />
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RevenueChart />
        </div>
        <TrafficChart />
      </div>
      <UsersTable />
    </AdminLayout>
  );
};

export default Index;
