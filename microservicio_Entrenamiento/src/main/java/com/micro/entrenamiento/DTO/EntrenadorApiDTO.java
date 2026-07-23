package com.micro.entrenamiento.DTO;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class EntrenadorApiDTO {

    @JsonProperty("ent_id")
    private Long entId;

    @JsonProperty("persona")
    private PersonaApiDTO persona;

    @JsonProperty("ent_especialidad")
    private String entEspecialidad;

    @JsonProperty("ent_profesion")
    private String entProfesion;

    @JsonProperty("ent_experiencia")
    private String entExperiencia;

    public EntrenadorApiDTO(Long entId, PersonaApiDTO persona) {
        this.entId = entId;
        this.persona = persona;
    }
}