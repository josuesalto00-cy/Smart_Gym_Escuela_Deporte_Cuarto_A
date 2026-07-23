package com.example.aientrenador.ResponseDTO;

import lombok.Data;

import java.util.List;

@Data
public class DiaEntrenamientoDTO {

    private String tipo;

    private List<Object> ejercicios;

    private String justificacion;
}
