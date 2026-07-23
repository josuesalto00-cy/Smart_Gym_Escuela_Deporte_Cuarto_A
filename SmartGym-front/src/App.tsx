import { BrowserRouter, Routes, Route } from "react-router-dom"
import { ThemeProvider } from "./contexts/ThemeContext"
import { AuthProvider } from "./contexts/AuthContext"
import { PersonaProvider } from "./contexts/PersonaContext"
import ProtectedRoute from "./components/ProtectedRoute"
import RoleRoute from "./components/RoleRoute"
import Layout from "./components/Layout"
import Landing from "./pages/Landing"
import Login from "./pages/Login"
import Register from "./pages/Register"
import ProfileSetup from "./pages/ProfileSetup"
import Sections from "./pages/Sections"
import Profile from "./pages/Profile"
import AlimentacionPage from "./features/alimentacion/AlimentacionPage"
import Food from "./pages/Food"
import Attendance from "./pages/Attendance"
import Progress from "./pages/Progress"
import Bookings from "./pages/Bookings"
import Training from "./pages/Training"
import Clinic from "./pages/Clinic"
import Settings from "./pages/Settings"
import ComponentsDemo from "./pages/ComponentsDemo"
import AdminLayout from "./features/admin/components/AdminLayout"
import AdminDashboard from "./features/admin/pages/AdminDashboard"
import AdminUsers from "./features/admin/pages/AdminUsers"
import AdminContent from "./features/admin/pages/AdminContent"
import AdminReports from "./features/admin/pages/AdminReports"
import AdminAdd from "./features/admin/pages/AdminAdd"
import AdminAddLugares from "./features/admin/pages/AdminAddLugares"
import AdminAddEjercicios from "./features/admin/pages/AdminAddEjercicios"
import AdminAddPlanesEntreno from "./features/admin/pages/AdminAddPlanesEntreno"
import AdminAddPlanesNutricion from "./features/admin/pages/AdminAddPlanesNutricion"
import AdminAddComidas from "./features/admin/pages/AdminAddComidas"
import AdminAddPlanComidas from "./features/admin/pages/AdminAddPlanComidas"
import NotFound from "./pages/NotFound"

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <PersonaProvider>
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/components" element={<ComponentsDemo />} />
              
              <Route element={<ProtectedRoute />}>
                <Route path="/profile-setup" element={<ProfileSetup />} />
                <Route element={<Layout />}>
                  <Route path="/app" element={<Sections />} />
                  <Route path="/profile" element={<Profile />} />
                  <Route path="/app/nutrition" element={<AlimentacionPage />} />
                  <Route path="/app/food" element={<Food />} />
                  <Route path="/app/attendance" element={<Attendance />} />
                  <Route path="/app/progress" element={<Progress />} />
                  <Route path="/app/bookings" element={<Bookings />} />
                  <Route path="/app/training" element={<Training />} />
                  <Route path="/app/clinic" element={<Clinic />} />
                  <Route path="/settings" element={<Settings />} />
                </Route>

                <Route element={<RoleRoute allowedRoles={["ADMINISTRADOR"]} />}>
                  <Route element={<AdminLayout />}>
                    <Route path="/admin" element={<AdminDashboard />} />
                    <Route path="/admin/users" element={<AdminUsers />} />
                    <Route path="/admin/content" element={<AdminContent />} />
                    <Route path="/admin/add" element={<AdminAdd />} />
                    <Route path="/admin/add/places" element={<AdminAddLugares />} />
                    <Route path="/admin/add/exercises" element={<AdminAddEjercicios />} />
                    <Route path="/admin/add/training-plans" element={<AdminAddPlanesEntreno />} />
                    <Route path="/admin/add/nutrition-plans" element={<AdminAddPlanesNutricion />} />
                    <Route path="/admin/add/foods" element={<AdminAddComidas />} />
                    <Route path="/admin/add/meal-plans" element={<AdminAddPlanComidas />} />
                    <Route path="/admin/reports" element={<AdminReports />} />
                  </Route>
                </Route>
              </Route>
              <Route path="*" element={<NotFound />} />
            </Routes>
          </PersonaProvider>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  )
}
