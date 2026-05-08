import axios from "axios"

const API_URL =
  "http://127.0.0.1:3000/api/orders"

export const getOrders = async () => {

  const response =
    await axios.get(API_URL)

  return response.data
}