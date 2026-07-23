package com.smartgym.usuarios.dto;

import java.util.List;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class LoginResponseDTO {

    private Long id;
    private String correo;
    private List<String> roles;
    private String token;
    private String tipoToken;
    private String mensaje;

}