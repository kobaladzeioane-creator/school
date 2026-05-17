import { useMemo, useState } from "react";
import { MapPin, Users, Image as ImageIcon } from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { AddLocation, TripLocationInput } from "@/components/admin/AddLocation";

const initialTrips: TripLocationInput[] = [
  {
    name: "ერთდღიანი ტური ყაზბეგში",
    destination: "ყაზბეგი",
    childrenCount: 24,
    price: 95,
    images: [
      "https://picsum.photos/id/1018/1200/800",
      "https://picsum.photos/id/1015/1200/800",
      "https://picsum.photos/id/1016/1200/800",
    ],
  },
  {
    name: "ორღამიანი ტური ბორჯომში",
    destination: "ბორჯომი",
    childrenCount: 31,
    price: 140,
    images: [
      "https://picsum.photos/id/1040/1200/800",
      "https://picsum.photos/id/1043/1200/800",
      "https://picsum.photos/id/1044/1200/800",
    ],
  },
  {
    name: "ზღვის ტური ბათუმში",
    destination: "ბათუმი",
    childrenCount: 28,
    price: 160,
    images: [
      "https://picsum.photos/id/1011/1200/800",
      "https://picsum.photos/id/1003/1200/800",
      "https://picsum.photos/id/1005/1200/800",
    ],
  },
];

const Trips = () => {
  const [trips, setTrips] = useState<TripLocationInput[]>(initialTrips);

  const totalChildren = useMemo(
    () => trips.reduce((sum, trip) => sum + trip.childrenCount, 0),
    [trips],
  );

  return (
    <AdminLayout title="ტურები / მიმართულებები" subtitle="ფრონტისთვის მართე მიმართულება, ბავშვების რაოდენობა და ფოტოები.">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-border/60 bg-card p-4 shadow-sm">
          <p className="text-sm text-muted-foreground">ტურების რაოდენობა</p>
          <p className="mt-2 text-2xl font-bold">{trips.length}</p>
        </div>
        <div className="rounded-2xl border border-border/60 bg-card p-4 shadow-sm">
          <p className="text-sm text-muted-foreground">სულ ბავშვები</p>
          <p className="mt-2 text-2xl font-bold">{totalChildren}</p>
        </div>
        <div className="rounded-2xl border border-border/60 bg-card p-4 shadow-sm">
          <p className="text-sm text-muted-foreground">საშუალო ფასი</p>
          <p className="mt-2 text-2xl font-bold">
            {trips.length === 0 ? 0 : Math.round(trips.reduce((sum, trip) => sum + trip.price, 0) / trips.length)} ₾
          </p>
        </div>
      </div>

      <AddLocation onLocationCreated={(item) => setTrips((current) => [item, ...current])} />

      <div className="grid gap-4 xl:grid-cols-2">
        {trips.map((trip) => (
          <article key={`${trip.name}-${trip.destination}`} className="rounded-2xl border border-border/60 bg-card p-5 shadow-sm">
            <h3 className="text-lg font-semibold">{trip.name}</h3>

            <div className="mt-4 grid gap-3 text-sm text-muted-foreground md:grid-cols-3">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>{trip.destination}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                <span>{trip.childrenCount} ბავშვი</span>
              </div>
              <div className="flex items-center gap-2">
                <ImageIcon className="h-4 w-4" />
                <span>{trip.images.length} ფოტო</span>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between text-sm">
              <span className="text-muted-foreground">ფასი ერთ ბავშვზე</span>
              <span className="font-semibold">{trip.price} ₾</span>
            </div>

            {trip.images.length > 0 && (
              <div className="mt-4 grid grid-cols-2 gap-2">
                {trip.images.map((imageUrl) => (
                  <img
                    key={imageUrl}
                    src={imageUrl}
                    alt={`${trip.name} ფოტო`}
                    className="h-32 w-full rounded-md object-cover"
                    loading="lazy"
                  />
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </AdminLayout>
  );
};

export default Trips;
