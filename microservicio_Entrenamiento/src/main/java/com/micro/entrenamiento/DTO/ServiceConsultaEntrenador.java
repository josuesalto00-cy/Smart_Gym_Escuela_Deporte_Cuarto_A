package com.micro.entrenamiento.DTO;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.core.ParameterizedTypeReference;
import java.util.List;
import java.util.Collections;

@Service
public class ServiceConsultaEntrenador {

    private final RestClient restClient;

    public ServiceConsultaEntrenador(@Value("${personService.url}") String baseUrl) {
        this.restClient = RestClient.builder()
                .baseUrl(baseUrl + "api/personas/entrenadores")
                .build();
    }

    public EntrenadorApiDTO obtenerEntrenadorPorId(Long entId) {
        if (entId == null) {
            return null;
        }
        try {
            return restClient.get()
                    .uri("/{id}", entId)
                    .retrieve()
                    .body(EntrenadorApiDTO.class);
        } catch (HttpClientErrorException.NotFound e) {
            System.err.println("[Consulta Entrenador] Entrenador con ID " + entId + " no encontrado (404).");
            return null;
        } catch (Exception e) {
            System.err.println("[Consulta Entrenador] Error al conectar con el microservicio de personas: " + e.getMessage());
            return null;
        }
    }

    public List<EntrenadorApiDTO> obtenerTodosLosEntrenadores() {
        try {
            return restClient.get()
                    .retrieve()
                    .body(new ParameterizedTypeReference<List<EntrenadorApiDTO>>() {});
        } catch (Exception e) {
            System.err.println("[Consulta Entrenador] Error al obtener listado de entrenadores: " + e.getMessage());
            return Collections.emptyList();
        }
    }

    public boolean existeEntrenador(Long entId) {
        if (entId == null) {
            return false;
        }
        try {
            EntrenadorApiDTO entrenador = restClient.get()
                    .uri("/{id}", entId)
                    .retrieve()
                    .body(EntrenadorApiDTO.class);
            return entrenador != null;
        } catch (HttpClientErrorException.NotFound e) {
            return false;
        } catch (Exception e) {
            return false;
        }
    }
}
