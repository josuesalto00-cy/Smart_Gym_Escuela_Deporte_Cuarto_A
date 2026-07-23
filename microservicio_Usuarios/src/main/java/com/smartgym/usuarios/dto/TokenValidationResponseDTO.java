package com.smartgym.usuarios.dto;

import java.util.List;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class TokenValidationResponseDTO {

    private Boolean valido;
    private Long id;
    private String correo;
    private String nickName;
    private String imagen;
    private Boolean estado;
    private List<String> roles;
    private String mensaje;
}