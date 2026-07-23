package com.example.aientrenador.ResponseDTO;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;

import java.util.List;

@Data

public class PlanNutricionalDTO {

    private String titulo;

    private String objetivo;


    @JsonProperty("principios_clave")
    private List<Object> principiosClave;


    @JsonProperty("ejemplo_dia_alimentacion")
    private EjemploAlimentacionDTO ejemploDiaAlimentacion;

    @JsonProperty("Imagenes de la comida")
    private String img_url;


    private String justificacion;
}