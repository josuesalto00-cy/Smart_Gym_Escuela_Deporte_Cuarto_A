package com.micro.entrenamiento.DTO;

import java.time.LocalDate;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter    
public class PersonaApiDTO {

    @JsonProperty("perId") 
    private Long id;

    @JsonProperty("perCedula") 
    private String cedula; 

    @JsonProperty("usuId") 
    private Long usuId;

    @JsonProperty("perNombres")
    private String nombres;

    @JsonProperty("perApellidos")
    private String apellidos;

    @JsonProperty("perFechaNacimiento")
    private LocalDate fechaNacimiento;

    @JsonProperty("perGenero")
    private String genero;

    @JsonProperty("perTelefono")
    private String telefono;

    @JsonProperty("perDireccion")
    private String direccion;
}