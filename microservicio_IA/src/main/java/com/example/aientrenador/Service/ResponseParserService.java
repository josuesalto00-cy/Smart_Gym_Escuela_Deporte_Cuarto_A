package com.example.aientrenador.Service;

import com.example.aientrenador.DTO.AnalisisResponseDTO;

public interface ResponseParserService {
    AnalisisResponseDTO convertir(String respuesta);
}
