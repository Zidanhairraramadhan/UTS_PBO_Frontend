import { useEffect, useState } from "react"

import {
  updateRestaurant,
} from "../services/restaurantService"

export default function EditRestaurantModal({
  isOpen,
  onClose,
  onSuccess,
  selectedData,
}) {

  const [formData, setFormData] = useState({
    nama_menu: "",
    kategori: "",
    harga: 0,
    stok: 0,
    status: "Tersedia",
    deskripsi: "",
  })

  useEffect(() => {

    if (selectedData) {

      setFormData({
        nama_menu: selectedData.nama_menu,
        kategori: selectedData.kategori,
        harga: selectedData.harga,
        stok: selectedData.stok,
        status: selectedData.status,
        deskripsi: selectedData.deskripsi,
      })
    }

  }, [selectedData])

  const handleChange = (e) => {

    const { name, value } = e.target

    setFormData({
      ...formData,
      [name]:
        name === "harga" || name === "stok"
          ? Number(value)
          : value,
    })
  }

  const handleSubmit = async (e) => {

    e.preventDefault()

    try {

      await updateRestaurant(
        selectedData.id,
        formData
      )

      onSuccess()

      onClose()

    } catch (error) {

      console.log(error)

      alert("Gagal update menu")
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

      <div className="bg-white w-full max-w-xl rounded-3xl p-8">

        <h1 className="text-3xl font-bold mb-6">
          Edit Menu ✏️
        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >

          <input
            type="text"
            name="nama_menu"
            placeholder="Nama Menu"
            value={formData.nama_menu}
            onChange={handleChange}
            className="w-full border p-4 rounded-2xl"
            required
          />

          <input
            type="text"
            name="kategori"
            placeholder="Kategori"
            value={formData.kategori}
            onChange={handleChange}
            className="w-full border p-4 rounded-2xl"
            required
          />

          <input
            type="number"
            name="harga"
            placeholder="Harga"
            value={formData.harga}
            onChange={handleChange}
            className="w-full border p-4 rounded-2xl"
            required
          />

          <input
            type="number"
            name="stok"
            placeholder="Stok"
            value={formData.stok}
            onChange={handleChange}
            className="w-full border p-4 rounded-2xl"
            required
          />

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full border p-4 rounded-2xl"
          >
            <option value="Tersedia">
              Tersedia
            </option>

            <option value="Habis">
              Habis
            </option>
          </select>

          <textarea
            name="deskripsi"
            placeholder="Deskripsi"
            value={formData.deskripsi}
            onChange={handleChange}
            className="w-full border p-4 rounded-2xl"
          />

          <div className="flex justify-end gap-4 pt-4">

            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 rounded-2xl bg-slate-300"
            >
              Batal
            </button>

            <button
              type="submit"
              className="px-6 py-3 rounded-2xl bg-yellow-500 text-white"
            >
              Update
            </button>

          </div>

        </form>

      </div>

    </div>
  )
}