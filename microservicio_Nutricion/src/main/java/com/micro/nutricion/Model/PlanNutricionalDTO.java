package com.micro.nutricion.Model;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;

import java.util.List;
import java.util.Map;

@Data
public class PlanNutricionalDTO {

    @JsonProperty("per_id")
    private Long personaId;

    private String titulo;

    private String objetivo;

    @JsonProperty("principios_clave")
    private List<String> principiosClave;

    @JsonProperty("ejemplo_dia_alimentacion")
    private Map<String, String> ejemploDiaAlimentacion;

    private String justificacion;

}