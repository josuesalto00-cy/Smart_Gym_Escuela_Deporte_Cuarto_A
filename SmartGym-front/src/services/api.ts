import axios from "axios"

function createClient(baseURL: string, timeout = 10000) {
  const client = axios.create({ baseURL, timeout })

  client.interceptors.request.use((config) => {
    const token = localStorage.getItem("smartgym_token")
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  })

  client.interceptors.response.use(
    (res) => res,
    (err) => {
      if (err.response?.status === 401) {
        localStorage.removeItem("smartgym_token")
        window.location.href = "/login"
      }
      return Promise.reject(err)
    }
  )

  return client
}

export const usuariosAPI = createClient("/api/usuarios")
export const reservaAPI = createClient("/api/reservas")
export const personaAPI = createClient("/api/personas")
export const clinicaAPI = createClient("/api/clinica")
export const nutricionAPI = createClient("/api/nutricion")
export const entrenamientoAPI = createClient("/api/entrenamiento")
export const iaAPI = createClient("/api/ia", 200000)
