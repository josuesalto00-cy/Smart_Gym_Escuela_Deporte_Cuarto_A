package com.example.aientrenador.ServiceImplements;

import com.example.aientrenador.DTO.AnalisisResponseDTO;
import com.example.aientrenador.Service.PlanGeneratorService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class PlanGeneratorImplement implements PlanGeneratorService {


    @Override
    public AnalisisResponseDTO generarPlan(AnalisisResponseDTO respuesta) {
        AnalisisResponseDTO nuevo = new AnalisisResponseDTO();

        nuevo.setPlanEntrenamientoSemanal(respuesta.getPlanEntrenamientoSemanal());
        nuevo.setPlanNutricional(respuesta.getPlanNutricional());
        nuevo.setEjerciciosRecomendados(respuesta.getEjerciciosRecomendados());
        nuevo.setEjerciciosAEvitar(respuesta.getEjerciciosAEvitar());
        nuevo.setRecomendacionesSeguridad(respuesta.getRecomendacionesSeguridad());
        nuevo.setRiesgosEncontrados(respuesta.getRiesgosEncontrados());
        nuevo.setConsejosRendimiento(respuesta.getConsejosRendimiento());

        return nuevo;
    }
}
