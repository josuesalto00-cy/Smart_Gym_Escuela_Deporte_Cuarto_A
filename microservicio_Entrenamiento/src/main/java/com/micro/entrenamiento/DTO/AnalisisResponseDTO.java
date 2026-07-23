package com.micro.entrenamiento.DTO;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.micro.entrenamiento.Model.PlanEntrenamiento;

import lombok.Data;

@Data
public class AnalisisResponseDTO {

    @JsonProperty("plan_entrenamiento_semanal")
    private PlanEntrenamiento planEntrenamientoSemanal;

    @JsonProperty("ejercicios_recomendados")
    private EjerciciosRecomendados ejerciciosRecomendados;

    @JsonProperty("ejercicios_a_evitar")
    private EjerciciosAEvitar ejerciciosAEvitar;
    
    @JsonProperty("consejos_para_mejorar_rendimiento")
    private ConsejosMejorRendimiento consejosParaMejorarRendimiento;

}
