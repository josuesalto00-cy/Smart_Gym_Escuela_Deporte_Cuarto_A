package com.example.aientrenador.Service;

import com.example.aientrenador.DTO.TrazabilidadDTO;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

@Service
@RequiredArgsConstructor
public class TrazabilidadClient {

    private final RestClient restClient;

    public TrazabilidadDTO buscarTrazabilidad(Long id){
        return restClient.get()
                .uri("https://6kwcgkwj-3004.brs.devtunnels.ms/api/clinica/trazabilidad/buscar/{id}", id)
                .retrieve()
                .body(TrazabilidadDTO.class);
    }
}
