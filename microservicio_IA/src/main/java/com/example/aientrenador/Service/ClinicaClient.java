package com.example.aientrenador.Service;

import com.example.aientrenador.DTO.AnalisisRequestDTO;
import com.example.aientrenador.DTO.HistorialClinicoDTO;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

@Service
@RequiredArgsConstructor
public class ClinicaClient {

    private final RestClient restClient;

    public HistorialClinicoDTO obtenerClinica(Long id){
        return restClient.get()
                .uri("https://6kwcgkwj-3004.brs.devtunnels.ms/api/clinica/historial/buscar/{id}", id)
                .retrieve()
                .body(HistorialClinicoDTO.class);
    }
}
