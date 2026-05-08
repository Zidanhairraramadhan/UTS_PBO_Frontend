import { useEffect, useState } from "react"

import {
  getRestaurants,
} from "../services/restaurantService"

import toast from "react-hot-toast"

import Sidebar from "../components/Sidebar"

function Dashboard() {

  const [restaurants, setRestaurants] = useState([])

  const [search, setSearch] =
    useState("")

  const [activeMenu, setActiveMenu] =
    useState("restaurant")

  const [isSidebarOpen, setIsSidebarOpen] =
    useState(false)

  /* =========================
     ORDERS STATE
  ========================= */

  const [orders, setOrders] = useState([
    {
      id: 1,
      pelanggan: "Andi",
      menu: "Nasi Goreng",
      jumlah: 2,
      total: 40000,
      status: "Diproses",
    },
    {
      id: 2,
      pelanggan: "Budi",
      menu: "Mie Ayam",
      jumlah: 1,
      total: 18000,
      status: "Selesai",
    },
    {
      id: 3,
      pelanggan: "Siti",
      menu: "Es Teh",
      jumlah: 3,
      total: 15000,
      status: "Diproses",
    },
  ])

  /* =========================
     FETCH MENU
  ========================= */

  const fetchData = async () => {

    try {

      const result =
        await getRestaurants()

      setRestaurants(result.data)

    } catch (error) {

      console.log(error)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  /* =========================
     DASHBOARD COUNT
  ========================= */

  const totalMenu =
    restaurants.length

  const tersedia =
    restaurants.filter(
      (item) =>
        item.status === "Tersedia"
    ).length

  const habis =
    restaurants.filter(
      (item) =>
        item.status === "Habis"
    ).length

  /* =========================
     SEARCH MENU
  ========================= */

  const filteredMenu =
    restaurants.filter((item) =>
      item.nama_menu
        .toLowerCase()
        .includes(search.toLowerCase())
    )

  /* =========================
     UPDATE STATUS ORDER
  ========================= */

  const handleOrderStatus = (
    id,
    value
  ) => {

    const updatedOrders =
      orders.map((order) =>

        order.id === id
          ? {
              ...order,
              status: value,
            }
          : order
      )

    setOrders(updatedOrders)

    toast.success(
      "Status pesanan diperbarui"
    )
  }

  return (

    <div className="flex min-h-screen bg-gray-100">

      {/* SIDEBAR */}
      <Sidebar
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
      />

      {/* CONTENT */}
      <div className="flex-1 lg:ml-72">

        {/* HEADER */}
        <div className="bg-white p-5 md:p-10 flex flex-col lg:flex-row lg:justify-between lg:items-center shadow gap-5">

          <div className="flex items-center gap-4">

            <button
              onClick={() =>
                setIsSidebarOpen(true)
              }
              className="lg:hidden text-4xl"
            >
              ☰
            </button>

            <div>

              <h1 className="text-3xl md:text-5xl font-bold text-[#102542]">
                Dashboard Restaurant 🍴
              </h1>

              <p className="text-gray-500 mt-2 text-base md:text-lg">
                Sistem Manajemen Restaurant Modern
              </p>

            </div>

          </div>

          <div className="flex flex-col md:flex-row gap-4">

            <input
              type="text"
              placeholder="Cari menu..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              className="border border-gray-300 px-6 py-4 rounded-2xl outline-none text-lg w-full md:w-96"
            />

          </div>

        </div>

       
        {/* =========================
            MENU DASHBOARD
        ========================= */}

        {activeMenu ===
          "restaurant" && (
          <>

            {/* STAT CARD */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 p-5 md:p-10">

              <div className="bg-gradient-to-r from-blue-500 to-blue-700 text-white p-8 rounded-3xl shadow-xl">

                <h2 className="text-2xl">
                  Total Menu
                </h2>

                <h1 className="text-5xl font-bold mt-5">
                  {totalMenu}
                </h1>

              </div>

              <div className="bg-green-600 text-white p-8 rounded-3xl shadow-xl">

                <h2 className="text-2xl">
                  Menu Tersedia
                </h2>

                <h1 className="text-5xl font-bold mt-5">
                  {tersedia}
                </h1>

              </div>

              <div className="bg-red-600 text-white p-8 rounded-3xl shadow-xl">

                <h2 className="text-2xl">
                  Menu Habis
                </h2>

                <h1 className="text-5xl font-bold mt-5">
                  {habis}
                </h1>

              </div>

            </div>

            {/* MENU CARD */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 px-5 md:px-10 pb-10">

              {filteredMenu.map(
                (item) => (

                  <div
                    key={item.id}
                    className="bg-white rounded-3xl p-7 shadow-lg hover:shadow-2xl transition duration-300"
                  >

                    <div className="flex justify-between items-start">

                      <div>

                        <h2 className="text-3xl font-bold text-[#102542] leading-tight">
                          {
                            item.nama_menu
                          }
                        </h2>

                        <p className="text-gray-500 mt-3 text-lg">
                          {
                            item.kategori
                          }
                        </p>

                      </div>

                      <span
                        className={`px-4 py-2 rounded-full text-sm font-semibold ${
                          item.status ===
                          "Tersedia"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {item.status}
                      </span>

                    </div>

                    <h1 className="text-4xl font-bold text-green-600 mt-8">
                      Rp {item.harga}
                    </h1>

                    <p className="mt-4 text-lg text-gray-600">
                      Stok tersedia:
                      {" "}
                      {item.stok}
                    </p>

                    <div className="bg-gray-100 rounded-2xl p-4 mt-6 text-gray-600">
                      {item.deskripsi}
                    </div>

                  </div>
                )
              )}

            </div>

          </>
        )}

        {/* =========================
            ORDERS DASHBOARD
        ========================= */}

        {activeMenu === "orders" && (

          <div className="p-5 md:p-10">

            <div className="bg-white rounded-3xl p-8 shadow-lg">

              <h1 className="text-4xl font-bold text-[#102542]">
                Dashboard Pesanan 📋
              </h1>

              <p className="text-gray-500 mt-2 mb-8">
                Monitoring pesanan restaurant
              </p>

              <div className="overflow-x-auto">

                <table className="w-full">

                  <thead>

                    <tr className="border-b">

                      <th className="text-left py-4">
                        Pelanggan
                      </th>

                      <th className="text-left py-4">
                        Menu
                      </th>

                      <th className="text-left py-4">
                        Jumlah
                      </th>

                      <th className="text-left py-4">
                        Total
                      </th>

                      <th className="text-left py-4">
                        Status
                      </th>

                    </tr>

                  </thead>

                  <tbody>

                    {orders.map((item) => (

                      <tr
                        key={item.id}
                        className="border-b hover:bg-gray-50 transition"
                      >

                        <td className="py-5 font-semibold">
                          {
                            item.pelanggan
                          }
                        </td>

                        <td className="py-5">
                          {item.menu}
                        </td>

                        <td className="py-5">
                          {item.jumlah}
                        </td>

                        <td className="py-5 text-green-600 font-bold">
                          Rp {item.total}
                        </td>

                        <td className="py-5">

  <div className="relative inline-block">

    <select
      value={item.status}
      onChange={(e) =>
        handleOrderStatus(
          item.id,
          e.target.value
        )
      }
      className={`appearance-none px-5 py-3 rounded-2xl text-sm font-semibold pr-10 outline-none cursor-pointer transition ${
        item.status === "Selesai"
          ? "bg-green-100 text-green-700"
          : "bg-yellow-100 text-yellow-700"
      }`}
    >

      <option value="Diproses">
        Diproses
      </option>

      <option value="Selesai">
        Selesai
      </option>

    </select>

    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs pointer-events-none">
      ▼
    </span>

  </div>

</td>

                      </tr>

                    ))}

                  </tbody>

                </table>

              </div>

            </div>

          </div>

        )}

      </div>

    </div>
  )
}

export default Dashboard