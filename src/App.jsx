import {
  Routes,
  Route,
} from "react-router-dom"

import Dashboard from "./pages/Dashboard"
import Orders from "./pages/Orders"
import Payments from "./pages/Payments"
import Customers from "./pages/Customers"

function App() {

  return (

    <Routes>

      {/* DASHBOARD */}
      <Route
        path="/"
        element={<Dashboard />}
      />

      {/* ORDERS */}
      <Route
        path="/orders"
        element={<Orders />}
      />

      {/* PAYMENTS */}
      <Route
        path="/payments"
        element={<Payments />}
      />

      {/* CUSTOMERS */}
      <Route
        path="/customers"
        element={<Customers />}
      />

    </Routes>
  )
}

export default App