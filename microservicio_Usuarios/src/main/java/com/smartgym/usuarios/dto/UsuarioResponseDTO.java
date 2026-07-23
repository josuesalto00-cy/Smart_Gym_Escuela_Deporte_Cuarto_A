package com.smartgym.usuarios.dto;

import java.time.LocalDateTime;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class UsuarioResponseDTO {

    private Long id;

    private String correo;

    private String nickName;

    private Boolean estado;

    private String imagen;
    
    private Integer intentosFallidos;
    private LocalDateTime fechaCreacion;
    private LocalDateTime fechaActualizacion;
    private String mensaje;
}