package com.micro.nutricion.DTO;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import java.util.List;

@Service
public class ServiceConsultaProfesional {

    private final RestClient restClient;

    public ServiceConsultaProfesional(@Value("${personService.url}") String baseUrl) {
        this.restClient = RestClient.builder()
                .baseUrl(baseUrl + "api/personas/profesionales")
                .build();
    }

    public List<ProfesionalApiDTO> obtenerTodosLosProfesionales() {
        return restClient.get()
                .retrieve()
                .body(new ParameterizedTypeReference<List<ProfesionalApiDTO>>() {
                });
    }

    public ProfesionalApiDTO obtenerProfesionalPorMedUsuId(String medUsuId) {
        try {
            List<ProfesionalApiDTO> todos = obtenerTodosLosProfesionales();
            return todos.stream()
                    .filter(p -> medUsuId.equals(p.getMedUsuId()))
                    .findFirst()
                    .orElse(null);
        } catch (Exception e) {
            return null;
        }
    }

    public ProfesionalApiDTO obtenerProfesionalPorId(Long nutricionistaId) {
        if (nutricionistaId == null) {
            System.err.println("[Servicio Profesional] El id recibido es NULO");
            return null;
        }

        try {
            List<ProfesionalApiDTO> todos = obtenerTodosLosProfesionales();

            if (todos == null || todos.isEmpty()) {
                System.err.println("[Servicio Profesional] La lista devuelta por el microservicio está vacía.");
                return null;
            }

            String idBuscadoStr = String.valueOf(nutricionistaId).trim();

            return todos.stream()
                    .filter(p -> p.getMedUsuId() != null && p.getMedUsuId().trim().equals(idBuscadoStr))
                    .findFirst()
                    .orElseGet(() -> {
                        System.err.println(
                                "[Servicio Profesional] No se encontró coincidencia para el id: " + idBuscadoStr);
                        return null;
                    });

        } catch (Exception e) {
            System.err.println("[Servicio Profesional] Error al obtener o procesar profesionales: " + e.getMessage());
            e.printStackTrace();
            return null;
        }
    }
}
