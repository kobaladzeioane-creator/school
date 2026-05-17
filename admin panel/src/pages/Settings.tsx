import { AdminLayout } from "@/components/admin/AdminLayout";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";

const Settings = () => {
  return (
    <AdminLayout title="პარამეტრები" subtitle="მართე ანგარიში და უპირატესობები.">
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Profile */}
        <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm lg:col-span-2">
          <h3 className="text-lg font-bold tracking-tight">პროფილი</h3>
          <p className="mb-6 text-sm text-muted-foreground">განაახლე შენი ინფორმაცია</p>

          <div className="mb-6 flex items-center gap-4">
            <Avatar className="h-20 w-20 ring-2 ring-primary/20">
              <AvatarFallback className="bg-gradient-primary text-xl font-semibold text-primary-foreground">ნკ</AvatarFallback>
            </Avatar>
            <div className="flex gap-2">
              <Button size="sm" variant="outline">ფოტოს ატვირთვა</Button>
              <Button size="sm" variant="ghost" className="text-destructive">წაშლა</Button>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>სახელი</Label>
              <Input defaultValue="ნიკა" />
            </div>
            <div className="space-y-2">
              <Label>გვარი</Label>
              <Input defaultValue="კაპანაძე" />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label>ელფოსტა</Label>
              <Input defaultValue="admin@nova.io" type="email" />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label>თანამდებობა</Label>
              <Input defaultValue="System Administrator" />
            </div>
          </div>

          <Separator className="my-6" />

          <div className="flex justify-end gap-2">
            <Button variant="outline">გაუქმება</Button>
            <Button className="bg-gradient-primary hover:opacity-90">ცვლილებების შენახვა</Button>
          </div>
        </div>

        {/* Preferences */}
        <div className="space-y-6">
          <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm">
            <h3 className="text-lg font-bold tracking-tight">შეტყობინებები</h3>
            <p className="mb-4 text-sm text-muted-foreground">აირჩიე რა გინდა მიიღო</p>
            <div className="space-y-4">
              {[
                { label: "ელფოსტა", desc: "ყოველდღიური განახლებები", on: true },
                { label: "Push", desc: "ბრაუზერის შეტყობინებები", on: true },
                { label: "SMS", desc: "კრიტიკული მოვლენები", on: false },
                { label: "მარკეტინგული", desc: "სიახლეები და აქციები", on: false },
              ].map((s) => (
                <div key={s.label} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">{s.label}</p>
                    <p className="text-xs text-muted-foreground">{s.desc}</p>
                  </div>
                  <Switch defaultChecked={s.on} />
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm">
            <h3 className="text-lg font-bold tracking-tight">უსაფრთხოება</h3>
            <p className="mb-4 text-sm text-muted-foreground">ანგარიშის დაცვა</p>
            <div className="space-y-3">
              <Button variant="outline" className="w-full justify-start">პაროლის შეცვლა</Button>
              <Button variant="outline" className="w-full justify-start">ორფაქტორიანი ავთენტიფიკაცია</Button>
              <Button variant="outline" className="w-full justify-start text-destructive hover:text-destructive">
                ანგარიშის წაშლა
              </Button>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Settings;
