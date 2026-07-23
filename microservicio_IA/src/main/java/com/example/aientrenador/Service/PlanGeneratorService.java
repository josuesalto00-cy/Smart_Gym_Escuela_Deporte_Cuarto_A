package com.example.aientrenador.Service;

import com.example.aientrenador.DTO.AnalisisResponseDTO;

public interface PlanGeneratorService {
    AnalisisResponseDTO generarPlan(AnalisisResponseDTO respuesta);
}
