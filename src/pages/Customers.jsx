import { useState } from "react"

import Sidebar from "../components/Sidebar"

function Customers() {

  const [isSidebarOpen, setIsSidebarOpen] =
    useState(false)

  const [search, setSearch] =
    useState("")

  const [customers] = useState([
    {
      id: 1,
      nama: "Andi",
      telepon: "08123456789",
      alamat: "Jakarta",
      total_order: 12,
    },
    {
      id: 2,
      nama: "Budi",
      telepon: "08987654321",
      alamat: "Bandung",
      total_order: 7,
    },
    {
      id: 3,
      nama: "Siti",
      telepon: "08211222333",
      alamat: "Surabaya",
      total_order: 15,
    },
  ])

  const filteredCustomers =
    customers.filter((item) =>

      item.nama
        .toLowerCase()
        .includes(search.toLowerCase())

      ||

      item.alamat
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
                Pelanggan 👥
              </h1>

              <p className="text-gray-500 mt-2 text-base md:text-lg">
                Data pelanggan restaurant
              </p>

            </div>

          </div>

          <input
            type="text"
            placeholder="Cari pelanggan..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="border border-gray-300 px-6 py-4 rounded-2xl outline-none text-lg w-full md:w-96"
          />

        </div>

        {/* TABLE */}
        <div className="p-5 md:p-10">

          <div className="bg-white rounded-3xl p-8 shadow-lg overflow-x-auto">

            <table className="w-full">

              <thead>

                <tr className="border-b">

                  <th className="text-left py-4">
                    Nama
                  </th>

                  <th className="text-left py-4">
                    Telepon
                  </th>

                  <th className="text-left py-4">
                    Alamat
                  </th>

                  <th className="text-left py-4">
                    Total Order
                  </th>

                </tr>

              </thead>

              <tbody>

                {filteredCustomers.map((item) => (

                  <tr
                    key={item.id}
                    className="border-b hover:bg-gray-50 transition"
                  >

                    <td className="py-5 font-semibold">
                      {item.nama}
                    </td>

                    <td className="py-5">
                      {item.telepon}
                    </td>

                    <td className="py-5">
                      {item.alamat}
                    </td>

                    <td className="py-5">

                      <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-semibold">
                        {item.total_order} Order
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

export default Customers