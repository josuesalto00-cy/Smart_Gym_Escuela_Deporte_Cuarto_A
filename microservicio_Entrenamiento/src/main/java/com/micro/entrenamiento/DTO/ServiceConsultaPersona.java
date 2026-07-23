package com.micro.entrenamiento.DTO;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.HttpClientErrorException;

@Service
public class ServiceConsultaPersona {
    private final RestClient restClient;

    public ServiceConsultaPersona(@Value("${personService.url}") String baseUrl) {
        this.restClient = RestClient.builder()
                .baseUrl(baseUrl + "api/personas")
                .build();
    }

    public PersonaApiDTO obtenerPersonaPorId(Long perId) {
        try {
            return restClient.get()
                    .uri("/{id}", perId) // Concatena el ID a la URL base de forma segura
                    .retrieve()
                    .body(PersonaApiDTO.class);
        } catch (HttpClientErrorException.NotFound e) {
            // Si el microservicio de personas devuelve un 404 (No Encontrado)
            return null;
        } catch (Exception e) {
            // Captura cualquier otro error de conexión o del servidor externo
            return null;
        }
    }
}