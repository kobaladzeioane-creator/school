import { MoreHorizontal } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const users = [
  { name: "ლუკა ბერიძე", email: "luka@example.com", role: "Admin", status: "active", spent: "$2,450", initials: "ლბ" },
  { name: "ანა გელაშვილი", email: "ana.g@example.com", role: "Editor", status: "active", spent: "$1,820", initials: "აგ" },
  { name: "გიორგი მაისურაძე", email: "giorgi@example.com", role: "User", status: "pending", spent: "$640", initials: "გმ" },
  { name: "მარიამ ჯანელიძე", email: "mari.j@example.com", role: "User", status: "active", spent: "$3,210", initials: "მჯ" },
  { name: "დავით კვარაცხელია", email: "dato.k@example.com", role: "Editor", status: "inactive", spent: "$120", initials: "დკ" },
  { name: "ნინო ქარდავა", email: "nino.q@example.com", role: "User", status: "active", spent: "$890", initials: "ნქ" },
];

const statusStyles: Record<string, string> = {
  active: "bg-success/10 text-success border-success/20",
  pending: "bg-warning/10 text-warning border-warning/20",
  inactive: "bg-muted text-muted-foreground border-border",
};

export function UsersTable() {
  return (
    <div className="rounded-2xl border border-border/60 bg-card shadow-sm">
      <div className="flex items-center justify-between border-b border-border/60 p-6">
        <div>
          <h3 className="text-lg font-bold tracking-tight">ბოლო მომხმარებლები</h3>
          <p className="text-sm text-muted-foreground">უახლესი დარეგისტრირებები</p>
        </div>
        <Button variant="outline" size="sm">ყველა ნახვა</Button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border/60 text-left text-xs uppercase tracking-wider text-muted-foreground">
              <th className="px-6 py-3 font-medium">მომხმარებელი</th>
              <th className="px-6 py-3 font-medium">როლი</th>
              <th className="px-6 py-3 font-medium">სტატუსი</th>
              <th className="px-6 py-3 font-medium">ხარჯი</th>
              <th className="px-6 py-3" />
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.email} className="border-b border-border/40 transition-smooth last:border-0 hover:bg-secondary/40">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-9 w-9">
                      <AvatarFallback className="bg-gradient-primary text-xs font-semibold text-primary-foreground">
                        {u.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">{u.name}</p>
                      <p className="truncate text-xs text-muted-foreground">{u.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm font-medium">{u.role}</span>
                </td>
                <td className="px-6 py-4">
                  <Badge variant="outline" className={cn("font-medium capitalize", statusStyles[u.status])}>
                    {u.status}
                  </Badge>
                </td>
                <td className="px-6 py-4 text-sm font-semibold">{u.spent}</td>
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
  );
}
