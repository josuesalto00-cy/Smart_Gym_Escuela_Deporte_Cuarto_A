package com.smartgym.usuarios.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class UsuarioRegistroDTO {

    @Email(message = "El correo debe tener un formato válido.")
    @NotBlank(message = "El correo es obligatorio.")
    @Size(max = 120, message = "El correo no debe superar los 120 caracteres.")
    private String correo;
    @NotBlank(message = "El nickname es obligatorio.")
private String nickName;

    @NotBlank(message = "La contraseña es obligatoria.")
    @Size(min = 8, max = 50, message = "La contraseña debe tener entre 8 y 50 caracteres.")
    private String contrasena;
    private String imagen;

    @NotNull(message = "El rol es obligatorio.")
    private Long rolId;
}