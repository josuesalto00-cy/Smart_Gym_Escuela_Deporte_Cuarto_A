package com.example.aientrenador.ResponseDTO;


import lombok.Data;

import java.util.List;

@Data
public class ConsejosDTO {

    private String titulo;

    private List<Object> lista;

    private String justificacion;
}
