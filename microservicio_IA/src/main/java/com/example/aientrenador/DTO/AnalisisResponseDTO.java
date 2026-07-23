package com.example.aientrenador.DTO;

import com.example.aientrenador.ResponseDTO.*;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;

import java.util.List;
@Data
public class AnalisisResponseDTO {

    @JsonProperty("plan_entrenamiento_semanal")
    private PlanEntrenamientoDTO planEntrenamientoSemanal;


    @JsonProperty("plan_nutricional")
    private PlanNutricionalDTO planNutricional;


    @JsonProperty("ejercicios_recomendados")
    private EjerciciosDTO ejerciciosRecomendados;


    @JsonProperty("ejercicios_a_evitar")
    private EjerciciosDTO ejerciciosAEvitar;


    @JsonProperty("recomendaciones_seguridad")
    private RecomendacionesDTO recomendacionesSeguridad;


    @JsonProperty("riesgos_encontrados")
    private RiesgosDTO riesgosEncontrados;


    @JsonProperty("consejos_para_mejorar_rendimiento")
    private ConsejosDTO consejosRendimiento;
}
