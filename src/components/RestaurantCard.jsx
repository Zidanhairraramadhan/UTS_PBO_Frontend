export default function RestaurantCard({
  item,
  onDelete,
  onEdit,
}) {

  return (
    <div className="bg-white rounded-3xl shadow-lg p-7">

      <div className="flex justify-between items-start">

        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            {item.nama_menu}
          </h1>

          <p className="text-slate-500 mt-1">
            {item.kategori}
          </p>
        </div>

        <span
          className={`
            px-4 py-2 rounded-full text-sm font-semibold
            ${
              item.status === "Tersedia"
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }
          `}
        >
          {item.status}
        </span>

      </div>

      <h2 className="text-5xl font-bold text-green-600 mt-8">
        Rp {item.harga}
      </h2>

      <p className="mt-4 text-slate-600">
        Stok tersedia: {item.stok}
      </p>

      <div className="mt-6 bg-slate-100 rounded-2xl p-4 text-slate-600">
        {item.deskripsi}
      </div>

      {/* BUTTON */}
      <div className="flex gap-3 mt-6">

        <button
          onClick={() => onEdit(item)}
          className="flex-1 bg-yellow-400 hover:bg-yellow-500 text-white py-3 rounded-2xl font-semibold transition"
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(item.id)}
          className="flex-1 bg-red-500 hover:bg-red-600 text-white py-3 rounded-2xl font-semibold transition"
        >
          Delete
        </button>

      </div>

    </div>
  )
}