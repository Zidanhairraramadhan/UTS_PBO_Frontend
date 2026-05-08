import { useState } from "react"

import Sidebar from "../components/Sidebar"

function Payments() {

  const [isSidebarOpen, setIsSidebarOpen] =
    useState(false)

  const [payments] = useState([
    {
      id: 1,
      pelanggan: "Andi",
      metode: "QRIS",
      total: 40000,
      status: "Berhasil",
    },
    {
      id: 2,
      pelanggan: "Budi",
      metode: "Cash",
      total: 18000,
      status: "Pending",
    },
    {
      id: 3,
      pelanggan: "Siti",
      metode: "Transfer",
      total: 15000,
      status: "Berhasil",
    },
  ])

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
                Pembayaran 💳
              </h1>

              <p className="text-gray-500 mt-2 text-base md:text-lg">
                Monitoring pembayaran restaurant
              </p>

            </div>

          </div>

        </div>

        {/* TABLE */}
        <div className="p-5 md:p-10">

          <div className="bg-white rounded-3xl p-8 shadow-lg overflow-x-auto">

            <table className="w-full">

              <thead>

                <tr className="border-b">

                  <th className="text-left py-4">
                    Pelanggan
                  </th>

                  <th className="text-left py-4">
                    Metode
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

                {payments.map((item) => (

                  <tr
                    key={item.id}
                    className="border-b hover:bg-gray-50 transition"
                  >

                    <td className="py-5 font-semibold">
                      {item.pelanggan}
                    </td>

                    <td className="py-5">
                      {item.metode}
                    </td>

                    <td className="py-5 text-green-600 font-bold">
                      Rp {item.total}
                    </td>

                    <td className="py-5">

                      <span
                        className={`px-5 py-2 rounded-full text-sm font-semibold ${
                          item.status ===
                          "Berhasil"
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {item.status}
                      </span>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  )
}

export default Payments