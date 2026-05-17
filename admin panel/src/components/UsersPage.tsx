"use client"
import { useEffect, useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Trash2, Edit, Plus, RefreshCw, Search } from "lucide-react"

export default function UsersPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  // 1. მონაცემების წამოღება ბექენდიდან
  const fetchBookings = async () => {
    setLoading(true);
    try {
      // დარწმუნდი რომ პორტი (8081) ემთხვევა შენს სერვერს
      const res = await fetch('http://localhost:8081/api/admin/bookings');
      const data = await res.json();
      setBookings(data);
    } catch (error) {
      console.error("მონაცემების ჩატვირთვა ვერ მოხერხდა:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  // 2. წაშლის ფუნქცია
  const handleDelete = async (id: string) => {
    if (window.confirm("ნამდვილად გსურთ ამ ჯავშნის წაშლა?")) {
      try {
        const res = await fetch(`http://localhost:8081/api/admin/bookings/${id}`, {
          method: 'DELETE',
        });
        if (res.ok) {
          setBookings(bookings.filter((b: any) => b._id !== id));
        }
      } catch (error) {
        console.error("წაშლა ვერ მოხერხდა");
      }
    }
  };

  // ძიების ფილტრი
  const filteredBookings = bookings.filter((b: any) => 
    b.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.destination?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      {/* Header სექცია */}
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold text-gray-900">მომხმარებლები</h1>
        <p className="text-gray-500">მართე და დააკვირდი ყველა მომხმარებლის ჯავშანს.</p>
      </div>

      {/* სტატისტიკის ბარათები */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">სულ ჯავშნები</p>
            <h3 className="text-2xl font-bold">{bookings.length}</h3>
          </div>
          <div className="bg-purple-100 p-3 rounded-xl text-purple-600">
            <Plus size={20} />
          </div>
        </div>
        {/* აქ შეგიძლია დაამატო სხვა ბარათებიც (მაგ: აქტიური, მოლოდინში) */}
      </div>

      {/* ცხრილის კონტეინერი */}
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input 
              type="text" 
              placeholder="ძიება სახელით ან მიმართულებით..." 
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-gray-50 border border-gray-100 focus:ring-2 focus:ring-purple-500 outline-none transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <Button variant="outline" onClick={fetchBookings} className="rounded-xl flex-1 md:flex-none">
              <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} /> განახლება
            </Button>
            <Button className="bg-purple-600 hover:bg-purple-700 rounded-xl flex-1 md:flex-none">
              <Plus className="w-4 h-4 mr-2" /> დამატება
            </Button>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-gray-50">
          <Table>
            <TableHeader className="bg-gray-50/50">
              <TableRow>
                <TableHead className="font-bold">მომხმარებელი</TableHead>
                <TableHead className="font-bold">მიმართულება</TableHead>
                <TableHead className="font-bold">რაოდენობა</TableHead>
                <TableHead className="font-bold">სტატუსი</TableHead>
                <TableHead className="text-right">მოქმედება</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-20 text-gray-400">იტვირთება მონაცემები...</TableCell>
                </TableRow>
              ) : filteredBookings.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-20 text-gray-400">ჯავშნები არ მოიძებნა</TableCell>
                </TableRow>
              ) : (
                filteredBookings.map((booking: any) => (
                  <TableRow key={booking._id} className="hover:bg-gray-50/50 transition-colors">
                    <TableCell>
                      <div className="font-semibold text-gray-900">{booking.name}</div>
                      <div className="text-xs text-gray-400">{booking.email}</div>
                    </TableCell>
                    <TableCell className="capitalize">{booking.destination}</TableCell>
                    <TableCell>{booking.students} მოსწავლე</TableCell>
                    <TableCell>
                      <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-green-100 text-green-600 uppercase">
                        აქტიური
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-blue-500">
                          <Edit size={16} />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8 text-red-500"
                          onClick={() => handleDelete(booking._id)}
                        >
                          <Trash2 size={16} />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  )
}