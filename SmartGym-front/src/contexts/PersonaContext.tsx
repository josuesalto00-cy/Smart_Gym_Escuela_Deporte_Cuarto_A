import { createContext, useContext, useState, useCallback, type ReactNode } from "react"
import type { AxiosError } from "axios"
import { personaService, type PersonaResponse, type ClienteResponse, type CreatePersonaRequest, type CreateClienteRequest, type AceptarConsentimientoRequest } from "../services/personaService"
import { clinicaService } from "../services/clinicaService"

interface PersonaContextType {
  persona: PersonaResponse | null
  cliente: ClienteResponse | null
  loading: boolean
  checkPersona: (usuId: number) => Promise<void>
  saveAll: (persona: CreatePersonaRequest, cliente: Omit<CreateClienteRequest, "perId">, consentimiento: AceptarConsentimientoRequest) => Promise<void>
}

const PersonaContext = createContext<PersonaContextType | null>(null)

export function PersonaProvider({ children }: { children: ReactNode }) {
  const [persona, setPersona] = useState<PersonaResponse | null>(null)
  const [cliente, setCliente] = useState<ClienteResponse | null>(null)
  const [loading, setLoading] = useState(false)

  const checkPersona = useCallback(async (usuId: number) => {
    setLoading(true)
    try {
      const { data: personaData } = await personaService.getPersonaByUsuarioId(usuId)
      setPersona(personaData)
      try {
        const { data: clienteData } = await personaService.getClienteByPersonaId(personaData.perId)
        setCliente(clienteData)
      } catch {
        setCliente(null)
      }
    } catch {
      setPersona(null)
      setCliente(null)
    } finally {
      setLoading(false)
    }
  }, [])

  const saveAll = useCallback(async (
    personaData: CreatePersonaRequest,
    clienteData: Omit<CreateClienteRequest, "perId">,
    consentimientoData: AceptarConsentimientoRequest
  ) => {
    let createdPersona: PersonaResponse

    try {
      const res = await personaService.createPersona(personaData)
      createdPersona = res.data
    } catch (err) {
      if ((err as AxiosError).response?.status === 409) {
        const res = await personaService.getPersonaByUsuarioId(personaData.usuId)
        createdPersona = res.data
      } else {
        throw err
      }
    }

    try {
      await personaService.aceptarConsentimiento({ perId: createdPersona.perId, conId: consentimientoData.conId })
    } catch (consentErr) {
      if ((consentErr as AxiosError).response?.status !== 409) {
        console.error("Consent failed:", consentErr)
        throw consentErr
      }
    }

    let existingCliente: ClienteResponse | null = null
    try {
      const res = await personaService.getClienteByPersonaId(createdPersona.perId)
      existingCliente = res.data
    } catch { /* no existe */ }

    if (!existingCliente) {
      try {
        await personaService.createCliente({ ...clienteData, perId: createdPersona.perId })
      } catch (clienteErr) {
        console.error("Cliente creation failed:", clienteErr)
        throw clienteErr
      }
    }

    try {
      await clinicaService.createExpediente({
        perId: createdPersona.perId,
        expAptoEntrenar: true,
        expObservaciones: "",
        expProximaRevision: "",
      })
    } catch (expErr) {
      if ((expErr as AxiosError).response?.status !== 409) {
        console.error("Expediente creation failed:", expErr)
      }
    }

    setPersona(createdPersona)
    setCliente(existingCliente)
  }, [])

  return (
    <PersonaContext.Provider value={{ persona, cliente, loading, checkPersona, saveAll }}>
      {children}
    </PersonaContext.Provider>
  )
}

export function usePersona() {
  const ctx = useContext(PersonaContext)
  if (!ctx) throw new Error("usePersona must be inside PersonaProvider")
  return ctx
}
