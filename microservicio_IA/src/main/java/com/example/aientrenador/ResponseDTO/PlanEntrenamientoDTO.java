package com.example.aientrenador.ResponseDTO;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;

import java.util.List;
import java.util.Map;

@Data
public class PlanEntrenamientoDTO {

    private String titulo;

    private String objetivo;

    private String frecuencia;


    @JsonProperty("estructura_sesion")
    private List<Object> estructuraSesion;


    @JsonProperty("dias_entrenamiento")
    private Map<String, DiaEntrenamientoDTO> diasEntrenamiento;


    @JsonProperty("notas_generales")
    private String notasGenerales;
}
