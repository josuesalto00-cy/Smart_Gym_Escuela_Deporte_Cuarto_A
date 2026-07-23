package com.micro.clinica.dto;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import java.util.List;

@Service
public class ServiceConsultaProfesional {

    private final RestClient restClient;

    public ServiceConsultaProfesional(@Value("${personaService.url}") String baseUrl) {
        this.restClient = RestClient.builder()
                .baseUrl(baseUrl + "/api/personas/profesionales")
                .build();
    }

    public List<ProfesionalApiDTO> obtenerTodosLosProfesionales() {
        return restClient.get()
                .retrieve()
                .body(new ParameterizedTypeReference<List<ProfesionalApiDTO>>() {});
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
}
