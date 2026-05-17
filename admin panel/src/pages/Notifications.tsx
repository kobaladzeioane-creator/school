import { useState } from "react";
import { Bell, CheckCheck, ShoppingCart, UserPlus, AlertTriangle, MessageSquare, CreditCard } from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const initialNotifications = [
  { id: 1, type: "order", icon: ShoppingCart, title: "ახალი შეკვეთა #ORD-3421", desc: "ლუკა ბერიძემ შეუკვეთა Premium Plan — $249", time: "5 წთ წინ", unread: true, color: "bg-gradient-primary" },
  { id: 2, type: "user", icon: UserPlus, title: "ახალი მომხმარებელი დარეგისტრირდა", desc: "ანა გელაშვილი შემოუერთდა პლატფორმას", time: "32 წთ წინ", unread: true, color: "bg-accent" },
  { id: 3, type: "alert", icon: AlertTriangle, title: "მაღალი დატვირთვა სერვერზე", desc: "CPU მოხმარება გადააჭარბა 85%-ს", time: "1 სთ წინ", unread: true, color: "bg-warning" },
  { id: 4, type: "payment", icon: CreditCard, title: "გადახდა მიღებულია", desc: "$899 — Enterprise plan მარიამ ჯანელიძისგან", time: "2 სთ წინ", unread: false, color: "bg-success" },
  { id: 5, type: "message", icon: MessageSquare, title: "ახალი მიმოხილვა", desc: "გიორგი მაისურაძემ დატოვა 5 ვარსკვლავი", time: "4 სთ წინ", unread: false, color: "bg-info" },
  { id: 6, type: "order", icon: ShoppingCart, title: "შეკვეთა გაუქმდა", desc: "#ORD-3417 — დავით კვარაცხელია", time: "გუშინ", unread: false, color: "bg-destructive" },
];

const filters = ["ყველა", "წაუკითხავი", "შეკვეთები", "მომხმარებლები", "სისტემა"];

const Notifications = () => {
  const [items, setItems] = useState(initialNotifications);
  const [active, setActive] = useState("ყველა");

  const filtered = items.filter((n) => {
    if (active === "ყველა") return true;
    if (active === "წაუკითხავი") return n.unread;
    if (active === "შეკვეთები") return n.type === "order";
    if (active === "მომხმარებლები") return n.type === "user";
    if (active === "სისტემა") return n.type === "alert";
    return true;
  });

  const unreadCount = items.filter((n) => n.unread).length;

  const markAllRead = () => setItems(items.map((n) => ({ ...n, unread: false })));

  return (
    <AdminLayout title="შეტყობინებები" subtitle={`გაქვს ${unreadCount} წაუკითხავი შეტყობინება.`}>
      <div className="rounded-2xl border border-border/60 bg-card shadow-sm">
        <div className="flex flex-col gap-4 border-b border-border/60 p-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <Button
                key={f}
                variant={active === f ? "default" : "outline"}
                size="sm"
                onClick={() => setActive(f)}
                className={cn(active === f && "bg-gradient-primary")}
              >
                {f}
                {f === "წაუკითხავი" && unreadCount > 0 && (
                  <Badge variant="secondary" className="ml-2 h-5 bg-background/20 px-1.5 text-xs">
                    {unreadCount}
                  </Badge>
                )}
              </Button>
            ))}
          </div>
          <Button variant="outline" size="sm" onClick={markAllRead} className="gap-2">
            <CheckCheck className="h-4 w-4" /> ყველას წაკითხვა
          </Button>
        </div>

        <div className="divide-y divide-border/40">
          {filtered.map((n) => (
            <div
              key={n.id}
              className={cn(
                "flex items-start gap-4 p-6 transition-smooth hover:bg-secondary/40",
                n.unread && "bg-primary/[0.02]"
              )}
            >
              <div className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-xl shadow-md", n.color)}>
                <n.icon className="h-5 w-5 text-primary-foreground" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm font-semibold">{n.title}</p>
                  {n.unread && <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />}
                </div>
                <p className="mt-0.5 text-sm text-muted-foreground">{n.desc}</p>
                <p className="mt-2 text-xs text-muted-foreground">{n.time}</p>
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="flex flex-col items-center gap-3 p-12 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary">
                <Bell className="h-6 w-6 text-muted-foreground" />
              </div>
              <p className="text-sm text-muted-foreground">შეტყობინებები არ მოიძებნა</p>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
};

export default Notifications;
