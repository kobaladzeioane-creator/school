import { useEffect, useMemo, useState } from "react";

import { Filter, MoreHorizontal, RefreshCcw, Search, UserPlus } from "lucide-react";

import { AdminLayout } from "@/components/admin/AdminLayout";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";

import { Badge } from "@/components/ui/badge";

import { Button } from "@/components/ui/button";

import { Input } from "@/components/ui/input";

import { StatCard } from "@/components/admin/StatCard";

import { Users as UsersIcon, UserCheck, UserX, Crown, MapPin } from "lucide-react";

import { cn } from "@/lib/utils";

import { useToast } from "@/hooks/use-toast";



type UserBookingRow = {

  id: string;

  name: string;

  email: string;

  role: string;

  status: "active" | "pending" | "inactive";

  joined: string;

  spent: string;

  destination: string;

  childrenCount: number;

  initials: string;

};



const fallbackUsers: UserBookingRow[] = [];



const statusStyles: Record<string, string> = {

  active: "bg-success/10 text-success border-success/20",

  pending: "bg-warning/10 text-warning border-warning/20",

  inactive: "bg-muted text-muted-foreground border-border",

};



const getInitials = (value: string) => {

  const parts = value.trim().split(/\s+/).filter(Boolean);

  if (parts.length === 0) return "??";

  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();

  return `${parts[0][0] ?? ""}${parts[1][0] ?? ""}`.toUpperCase();

};



const parseMoney = (amount: unknown) => {

  const numberAmount = typeof amount === "number" ? amount : Number(amount);

  return Number.isFinite(numberAmount) ? `${numberAmount} ₾` : "0 ₾";

};



const parseDate = (value: unknown) => {

  if (!value) return "-";

  const date = new Date(String(value));

  if (Number.isNaN(date.getTime())) return String(value);

  return date.toISOString().slice(0, 10);

};



const normalizeBooking = (booking: Record<string, unknown>, index: number): UserBookingRow => {

  const name = String(booking.fullName ?? booking.name ?? booking.userName ?? "უცნობი მომხმარებელი");

  const email = String(booking.email ?? booking.userEmail ?? `unknown-${index + 1}@example.com`);

  const destination = String(booking.destination ?? booking.location ?? booking.tripName ?? booking.tourName ?? "-");

  const childrenCountRaw = booking.childrenCount ?? booking.children ?? booking.childCount ?? booking.peopleCount ?? 0;

  const childrenCount = Number.isFinite(Number(childrenCountRaw)) ? Number(childrenCountRaw) : 0;

  const status = String(booking.status ?? "active").toLowerCase();



  return {

    id: String(booking.id ?? booking._id ?? `${email}-${index}`),

    name,

    email,

    role: "User",

    status: status === "pending" || status === "inactive" ? status : "active",

    joined: parseDate(booking.createdAt ?? booking.date ?? booking.joined),

    spent: parseMoney(booking.totalPrice ?? booking.price ?? booking.amount),

    destination,

    childrenCount,

    initials: getInitials(name),

  };

};



const getLocalBookingPayload = (): unknown[] => {

  const seedKeys = [

    "bookings",

    "booking",

    "trip_bookings",

    "school_trip_bookings",

    "submittedBookings",

  ];

  const discoveredKeys: string[] = [];



  for (let index = 0; index < localStorage.length; index += 1) {

    const key = localStorage.key(index);

    if (!key) continue;

    const lowered = key.toLowerCase();

    if (

      lowered.includes("booking") ||

      lowered.includes("reservation") ||

      lowered.includes("trip") ||

      lowered.includes("tour")

    ) {

      discoveredKeys.push(key);

    }

  }



  const candidateKeys = Array.from(new Set([...seedKeys, ...discoveredKeys]));



  for (const key of candidateKeys) {

    const raw = localStorage.getItem(key);

    if (!raw) continue;



    try {

      const parsed = JSON.parse(raw) as unknown;

      if (Array.isArray(parsed)) return parsed;

      if (parsed && typeof parsed === "object" && Array.isArray((parsed as { bookings?: unknown[] }).bookings)) {

        return (parsed as { bookings: unknown[] }).bookings;

      }

      if (parsed && typeof parsed === "object") return [parsed];

    } catch {

      continue;

    }

  }



  return [];

};



const buildBookingEndpoints = () => {

  const fromEnv = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.trim();

  const baseCandidates = [

    fromEnv,

    window.location.origin,

    "http://localhost:5000",

    "http://127.0.0.1:5000",

  ].filter((value): value is string => Boolean(value));



  const uniqueBases = Array.from(new Set(baseCandidates));

  return uniqueBases.flatMap((base) => [`${base}/api/bookings`, `${base}/api/booking`]);

};



const Users = () => {

  const { toast } = useToast();

  const [query, setQuery] = useState("");

  const [users, setUsers] = useState<UserBookingRow[]>(fallbackUsers);

  const [loading, setLoading] = useState(true);

  const [isRefreshing, setIsRefreshing] = useState(false);



  const fetchBookings = async (showErrorToast: boolean) => {

    setLoading((prev) => prev || !isRefreshing);

    setIsRefreshing(true);



    // #region agent log

    fetch("http://127.0.0.1:7922/ingest/a3512b09-cff4-4314-860e-f8b9242c2f14", {

      method: "POST",

      headers: { "Content-Type": "application/json", "X-Debug-Session-Id": "cf4f9c" },

      body: JSON.stringify({

        sessionId: "cf4f9c",

        runId: "initial",

        hypothesisId: "H1",

        location: "Users.tsx:fetchBookings:start",

        message: "fetchBookings started",

        data: { showErrorToast, isRefreshing },

        timestamp: Date.now(),

      }),

    }).catch(() => {});

    // #endregion



    try {

      const endpoints = buildBookingEndpoints();



      // #region agent log

      fetch("http://127.0.0.1:7922/ingest/a3512b09-cff4-4314-860e-f8b9242c2f14", {

        method: "POST",

        headers: { "Content-Type": "application/json", "X-Debug-Session-Id": "cf4f9c" },

        body: JSON.stringify({

          sessionId: "cf4f9c",

          runId: "initial",

          hypothesisId: "H1",

          location: "Users.tsx:fetchBookings:endpoints",

          message: "candidate endpoints built",

          data: { endpointsCount: endpoints.length, firstEndpoint: endpoints[0] ?? null },

          timestamp: Date.now(),

        }),

      }).catch(() => {});

      // #endregion



      let payload: unknown = null;

      let successfulEndpoint: string | null = null;

      for (const endpoint of endpoints) {

        const response = await fetch(endpoint);

        // #region agent log

        fetch("http://127.0.0.1:7922/ingest/a3512b09-cff4-4314-860e-f8b9242c2f14", {

          method: "POST",

          headers: { "Content-Type": "application/json", "X-Debug-Session-Id": "cf4f9c" },

          body: JSON.stringify({

            sessionId: "cf4f9c",

            runId: "initial",

            hypothesisId: "H2",

            location: "Users.tsx:fetchBookings:endpointResponse",

            message: "endpoint response received",

            data: { endpoint, ok: response.ok, status: response.status },

            timestamp: Date.now(),

          }),

        }).catch(() => {});

        // #endregion

        if (!response.ok) {

          continue;

        }



        payload = (await response.json()) as unknown;

        successfulEndpoint = endpoint;

        if (payload) break;

      }



      const rawRows = Array.isArray(payload)

        ? payload

        : payload && typeof payload === "object" && Array.isArray((payload as { bookings?: unknown[] }).bookings)

          ? (payload as { bookings: unknown[] }).bookings

          : payload && typeof payload === "object" && Array.isArray((payload as { data?: unknown[] }).data)

            ? (payload as { data: unknown[] }).data

            : [];



      // #region agent log

      fetch("http://127.0.0.1:7922/ingest/a3512b09-cff4-4314-860e-f8b9242c2f14", {

        method: "POST",

        headers: { "Content-Type": "application/json", "X-Debug-Session-Id": "cf4f9c" },

        body: JSON.stringify({

          sessionId: "cf4f9c",

          runId: "initial",

          hypothesisId: "H2",

          location: "Users.tsx:fetchBookings:payloadShape",

          message: "payload parsed",

          data: {

            successfulEndpoint,

            payloadType: Array.isArray(payload) ? "array" : typeof payload,

            rawRowsCount: rawRows.length,

          },

          timestamp: Date.now(),

        }),

      }).catch(() => {});

      // #endregion



      const apiRows = rawRows.map((item, index) => normalizeBooking(item as Record<string, unknown>, index));

      const localPayload = getLocalBookingPayload();

      const localRows = localPayload.map((item, index) =>

        normalizeBooking(item as Record<string, unknown>, index + 10000),

      );

      const rows = apiRows.length > 0 ? apiRows : localRows;



      // #region agent log

      fetch("http://127.0.0.1:7922/ingest/a3512b09-cff4-4314-860e-f8b9242c2f14", {

        method: "POST",

        headers: { "Content-Type": "application/json", "X-Debug-Session-Id": "cf4f9c" },

        body: JSON.stringify({

          sessionId: "cf4f9c",

          runId: "initial",

          hypothesisId: "H3",

          location: "Users.tsx:fetchBookings:sources",

          message: "source counts evaluated",

          data: {

            apiRowsCount: apiRows.length,

            localPayloadCount: localPayload.length,

            localRowsCount: localRows.length,

            selectedSource: apiRows.length > 0 ? "api" : "localStorage",

          },

          timestamp: Date.now(),

        }),

      }).catch(() => {});

      // #endregion



      if (rows.length > 0) {

        setUsers(rows);

      } else {

        setUsers(fallbackUsers);

      }

    } catch {

      // #region agent log

      fetch("http://127.0.0.1:7922/ingest/a3512b09-cff4-4314-860e-f8b9242c2f14", {

        method: "POST",

        headers: { "Content-Type": "application/json", "X-Debug-Session-Id": "cf4f9c" },

        body: JSON.stringify({

          sessionId: "cf4f9c",

          runId: "initial",

          hypothesisId: "H4",

          location: "Users.tsx:fetchBookings:catch",

          message: "fetchBookings threw",

          data: { usedLocalFallback: true },

          timestamp: Date.now(),

        }),

      }).catch(() => {});

      // #endregion



      const localRows = getLocalBookingPayload().map((item, index) =>

        normalizeBooking(item as Record<string, unknown>, index + 20000),

      );

      setUsers(localRows);

      if (showErrorToast) {

        toast({

          title: "Booking მონაცემები ვერ ჩაიტვირთა",

          description: "ვამოწმებთ localStorage მონაცემებს.",

          variant: "destructive",

        });

      }

    } finally {

      // #region agent log

      fetch("http://127.0.0.1:7922/ingest/a3512b09-cff4-4314-860e-f8b9242c2f14", {

        method: "POST",

        headers: { "Content-Type": "application/json", "X-Debug-Session-Id": "cf4f9c" },

        body: JSON.stringify({

          sessionId: "cf4f9c",

          runId: "initial",

          hypothesisId: "H5",

          location: "Users.tsx:fetchBookings:finally",

          message: "fetchBookings finished",

          data: { loadingAfter: false, refreshingAfter: false },

          timestamp: Date.now(),

        }),

      }).catch(() => {});

      // #endregion



      setLoading(false);

      setIsRefreshing(false);

    }

  };



  useEffect(() => {

    void fetchBookings(true);

    const timer = setInterval(() => {

      void fetchBookings(false);

    }, 5000);



    return () => clearInterval(timer);

  }, [toast]);



  useEffect(() => {

    const handleStorage = () => {

      void fetchBookings(false);

    };

    window.addEventListener("storage", handleStorage);

    return () => window.removeEventListener("storage", handleStorage);

  }, []);



  const filtered = users.filter(

    (u) => u.name.toLowerCase().includes(query.toLowerCase()) || u.email.toLowerCase().includes(query.toLowerCase())

  );

  const activeUsers = useMemo(() => users.filter((user) => user.status === "active").length, [users]);

  const inactiveUsers = useMemo(() => users.filter((user) => user.status === "inactive").length, [users]);

  const pendingUsers = useMemo(() => users.filter((user) => user.status === "pending").length, [users]);



  return (

    <AdminLayout title="მომხმარებლები" subtitle="მართე და დააკვირდი ყველა მომხმარებელს.">

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

        <StatCard title="სულ მომხმარებლები" value={String(users.length)} change={0} icon={UsersIcon} iconColor="bg-gradient-primary" />

        <StatCard title="აქტიური" value={String(activeUsers)} change={0} icon={UserCheck} iconColor="bg-success" />

        <StatCard title="არააქტიური" value={String(inactiveUsers)} change={0} icon={UserX} iconColor="bg-warning" />

        <StatCard title="მოლოდინში" value={String(pendingUsers)} change={0} icon={Crown} iconColor="bg-accent" />

      </div>



      <div className="rounded-2xl border border-border/60 bg-card shadow-sm">

        <div className="flex flex-col gap-4 border-b border-border/60 p-6 md:flex-row md:items-center md:justify-between">

          <div className="relative flex-1 md:max-w-sm">

            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

            <Input

              value={query}

              onChange={(e) => setQuery(e.target.value)}

              placeholder="ძიება სახელით ან ელფოსტით..."

              className="h-10 border-border/60 bg-secondary/50 pl-10"

            />

          </div>

          <div className="flex gap-2">

            <Button variant="outline" size="sm" className="gap-2">

              <Filter className="h-4 w-4" /> ფილტრი

            </Button>

            <Button

              variant="outline"

              size="sm"

              className="gap-2"

              onClick={() => void fetchBookings(true)}

              disabled={isRefreshing}

            >

              <RefreshCcw className={cn("h-4 w-4", isRefreshing && "animate-spin")} /> განახლება

            </Button>

            <Button size="sm" className="gap-2 bg-gradient-primary hover:opacity-90">

              <UserPlus className="h-4 w-4" /> დამატება

            </Button>

          </div>

        </div>

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead>

              <tr className="border-b border-border/60 text-left text-xs uppercase tracking-wider text-muted-foreground">

                <th className="px-6 py-3 font-medium">მომხმარებელი</th>

                <th className="px-6 py-3 font-medium">სად მიდის</th>

                <th className="px-6 py-3 font-medium">რაოდენობა</th>

                <th className="px-6 py-3 font-medium">სტატუსი</th>

                <th className="px-6 py-3 font-medium">ბუქინგის თარიღი</th>

                <th className="px-6 py-3 font-medium">გადახდილი</th>

                <th className="px-6 py-3" />

              </tr>

            </thead>

            <tbody>

              {loading && (

                <tr>

                  <td colSpan={7} className="px-6 py-10 text-center text-sm text-muted-foreground">

                    იტვირთება booking მონაცემები...

                  </td>

                </tr>

              )}

              {filtered.map((u) => (

                <tr key={u.id} className="border-b border-border/40 transition-smooth last:border-0 hover:bg-secondary/40">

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

                  <td className="px-6 py-4 text-sm font-medium">

                    <div className="flex items-center gap-2">

                      <MapPin className="h-4 w-4 text-muted-foreground" />

                      <span>{u.destination}</span>

                    </div>

                  </td>

                  <td className="px-6 py-4 text-sm font-semibold">{u.childrenCount}</td>

                  <td className="px-6 py-4">

                    <Badge variant="outline" className={cn("font-medium capitalize", statusStyles[u.status])}>

                      {u.status}

                    </Badge>

                  </td>

                  <td className="px-6 py-4 text-sm text-muted-foreground">{u.joined}</td>

                  <td className="px-6 py-4 text-sm font-semibold">{u.spent}</td>

                  <td className="px-6 py-4 text-right">

                    <Button variant="ghost" size="icon" className="h-8 w-8">

                      <MoreHorizontal className="h-4 w-4" />

                    </Button>

                  </td>

                </tr>

              ))}

              {!loading && filtered.length === 0 && (

                <tr>

                  <td colSpan={7} className="px-6 py-10 text-center text-sm text-muted-foreground">

                    ვერაფერი მოიძებნა

                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>

    </AdminLayout>

  );

};



export default Users;