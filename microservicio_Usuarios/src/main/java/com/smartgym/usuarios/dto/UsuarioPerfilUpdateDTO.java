package com.smartgym.usuarios.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class UsuarioPerfilUpdateDTO {

    @Email(message = "El correo debe tener un formato válido.")
    @NotBlank(message = "El correo es obligatorio.")
    @Size(max = 120, message = "El correo no debe superar los 120 caracteres.")
    private String correo;

    @NotBlank(message = "El nickname es obligatorio.")
    @Size(max = 50, message = "El nickname no debe superar los 50 caracteres.")
    private String nickName;

    @Size(min = 8, max = 50,
          message = "La contraseña debe tener entre 8 y 50 caracteres.")
    private String contrasena;

    @Size(max = 500, message = "La URL de la imagen no debe superar los 500 caracteres.")
    private String imagen;
}