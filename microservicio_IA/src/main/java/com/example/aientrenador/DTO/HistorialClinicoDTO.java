package com.example.aientrenador.DTO;

import lombok.RequiredArgsConstructor;

@RequiredArgsConstructor
public class HistorialClinicoDTO{

    Long his_id;
    Histipo his_tipo;
    String his_zona;
    String his_descripcion;

    public enum Histipo{
        LESION,
        RESTRICCION,
        ENFERMEDAD,
        CIRUGIA,
        OTRO
    }

    public Long getHis_id() {
        return his_id;
    }

    public void setHis_id(Long his_id) {
        this.his_id = his_id;
    }

    public Histipo getHis_tipo() {
        return his_tipo;
    }

    public void setHis_tipo(Histipo his_tipo) {
        this.his_tipo = his_tipo;
    }

    public String getHis_zona() {
        return his_zona;
    }

    public void setHis_zona(String his_zona) {
        this.his_zona = his_zona;
    }

    public String getHis_descripcion() {
        return his_descripcion;
    }

    public void setHis_descripcion(String his_descripcion) {
        this.his_descripcion = his_descripcion;
    }
}
