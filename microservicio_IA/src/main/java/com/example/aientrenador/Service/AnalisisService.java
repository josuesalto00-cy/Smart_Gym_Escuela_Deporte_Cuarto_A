package com.example.aientrenador.Service;

import com.example.aientrenador.DTO.AnalisisRequestDTO;
import com.example.aientrenador.DTO.AnalisisResponseDTO;

public interface AnalisisService {
    AnalisisResponseDTO analizar(AnalisisRequestDTO request);
}
