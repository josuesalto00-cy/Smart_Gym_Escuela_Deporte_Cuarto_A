package com.example.aientrenador.ResponseDTO;

import lombok.Data;

import java.util.List;

@Data
public class EjerciciosDTO {

    private String titulo;

    private String descripcion;

    private List<Object> lista;

    private String justificacion;
}