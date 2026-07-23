package com.example.aientrenador.ResponseDTO;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;

@Data
public class EjemploAlimentacionDTO {


    private String desayuno;


    @JsonProperty("media_manana")
    private String mediaManana;


    private String almuerzo;


    @JsonProperty("media_tarde")
    private String mediaTarde;


    private String cena;

}