import { Link, useLocation } from "react-router-dom"

function Sidebar({
  isOpen,
  setIsOpen,
}) {

  const location = useLocation()

  return (

    <>

      {/* OVERLAY MOBILE */}
      {isOpen && (

        <div
          onClick={() =>
            setIsOpen(false)
          }
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
        />

      )}

      {/* SIDEBAR */}
      <div
        className={`fixed top-0 left-0 h-screen w-72 bg-[#020B2D] text-white z-50 transform transition-transform duration-300

        ${
          isOpen
            ? "translate-x-0"
            : "-translate-x-full"
        }

        lg:translate-x-0`}
      >

        {/* HEADER */}
        <div className="p-8 flex items-center justify-between">

          <h1 className="text-5xl font-bold">
            🍽 RMS
          </h1>

          <button
            onClick={() =>
              setIsOpen(false)
            }
            className="lg:hidden text-3xl"
          >
            ✕
          </button>

        </div>

        {/* MENU */}
        <div className="px-5 flex flex-col gap-5">

          {/* DASHBOARD */}
          <Link
            to="/"
            className={`rounded-3xl p-6 transition duration-300

            ${
              location.pathname === "/"
                ? "bg-white/10 border border-white/10"
                : "hover:bg-white/5"
            }`}
          >

            <div className="flex items-center gap-4">

              <span className="text-4xl">
                🍴
              </span>

              <div>

                <h2 className="text-2xl font-bold">
                  Menu Restaurant
                </h2>

                <p className="text-gray-300 mt-1">
                  Dashboard menu
                </p>

              </div>

            </div>

          </Link>

          {/* ORDERS */}
          <Link
            to="/orders"
            className={`rounded-3xl p-6 transition duration-300

            ${
              location.pathname === "/orders"
                ? "bg-white/10 border border-white/10"
                : "hover:bg-white/5"
            }`}
          >

            <div className="flex items-center gap-4">

              <span className="text-4xl">
                📋
              </span>

              <div>

                <h2 className="text-2xl font-bold">
                  Pesanan
                </h2>

                <p className="text-gray-300 mt-1">
                  Monitoring order
                </p>

              </div>

            </div>

          </Link>

          {/* PAYMENTS */}
          <Link
            to="/payments"
            className={`rounded-3xl p-6 transition duration-300

            ${
              location.pathname === "/payments"
                ? "bg-white/10 border border-white/10"
                : "hover:bg-white/5"
            }`}
          >

            <div className="flex items-center gap-4">

              <span className="text-4xl">
                💳
              </span>

              <div>

                <h2 className="text-2xl font-bold">
                  Pembayaran
                </h2>

                <p className="text-gray-300 mt-1">
                  Data pembayaran
                </p>

              </div>

            </div>

          </Link>

          {/* CUSTOMERS */}
          <Link
            to="/customers"
            className={`rounded-3xl p-6 transition duration-300

            ${
              location.pathname === "/customers"
                ? "bg-white/10 border border-white/10"
                : "hover:bg-white/5"
            }`}
          >

            <div className="flex items-center gap-4">

              <span className="text-4xl">
                👥
              </span>

              <div>

                <h2 className="text-2xl font-bold">
                  Pelanggan
                </h2>

                <p className="text-gray-300 mt-1">
                  Data customer
                </p>

              </div>

            </div>

          </Link>

        </div>

      </div>

    </>
  )
}

export default Sidebar