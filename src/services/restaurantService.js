import axios from "axios"

const API_URL = "http://127.0.0.1:3000/api/restaurants"

export const getRestaurants = async () => {
  const response = await axios.get(API_URL)
  return response.data
}

export const createRestaurant = async (data) => {
  const response = await axios.post(API_URL, data)
  return response.data
}

export const updateRestaurant = async (id, data) => {
  const response = await axios.put(`${API_URL}/${id}`, data)
  return response.data
}

export const deleteRestaurant = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`)
  return response.data
}