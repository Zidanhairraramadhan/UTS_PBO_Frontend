import { useState } from "react"

import toast from "react-hot-toast"

import Sidebar from "../components/Sidebar"

function Orders() {

  const [isSidebarOpen, setIsSidebarOpen] =
    useState(false)

  const [search, setSearch] =
    useState("")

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

  const filteredOrders =
    orders.filter((item) =>

      item.pelanggan
        .toLowerCase()
        .includes(search.toLowerCase())

      ||

      item.menu
        .toLowerCase()
        .includes(search.toLowerCase())
    )

  return (

    <div className="flex min-h-screen bg-gray-100">

      <Sidebar
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
      />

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
                Pesanan 📋
              </h1>

              <p className="text-gray-500 mt-2 text-base md:text-lg">
                Monitoring pesanan restaurant
              </p>

            </div>

          </div>

          <input
            type="text"
            placeholder="Cari pesanan..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="border border-gray-300 px-6 py-4 rounded-2xl outline-none text-lg w-full md:w-96"
          />

        </div>

        {/* TABLE */}
        <div className="p-5 md:p-10">

          <div className="bg-white rounded-3xl p-8 shadow-lg">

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

                  {filteredOrders.map(
                    (item) => (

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

      </div>

    </div>
  )
}

export default Orders