package com.micro.nutricion.DTO;


import com.fasterxml.jackson.annotation.JsonProperty;

public class ProfesionalApiDTO {

    @JsonProperty("medUsuId")
    private String medUsuId;

    @JsonProperty("persona")
    private PersonaApiDTO persona;

    @JsonProperty("rolId")
    private Long rolId;

    @JsonProperty("medNumeroLicencia")
    private String medNumeroLicencia;

    @JsonProperty("medEspecialidad")
    private String medEspecialidad;

    public ProfesionalApiDTO() {
    }

    public String getMedUsuId() {
        return medUsuId;
    }

    public void setMedUsuId(String medUsuId) {
        this.medUsuId = medUsuId;
    }

    public PersonaApiDTO getPersona() {
        return persona;
    }

    public void setPersona(PersonaApiDTO persona) {
        this.persona = persona;
    }

    public Long getRolId() {
        return rolId;
    }

    public void setRolId(Long rolId) {
        this.rolId = rolId;
    }

    public String getMedNumeroLicencia() {
        return medNumeroLicencia;
    }

    public void setMedNumeroLicencia(String medNumeroLicencia) {
        this.medNumeroLicencia = medNumeroLicencia;
    }

    public String getMedEspecialidad() {
        return medEspecialidad;
    }

    public void setMedEspecialidad(String medEspecialidad) {
        this.medEspecialidad = medEspecialidad;
    }
}
