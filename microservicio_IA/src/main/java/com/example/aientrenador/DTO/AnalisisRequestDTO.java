package com.example.aientrenador.DTO;

public class AnalisisRequestDTO{
    private HistorialClinicoDTO historialClinicoDTO;
    private TrazabilidadDTO trazabilidadDTO;

    public TrazabilidadDTO getTrazabilidadDTO() {
        return trazabilidadDTO;
    }

    public void setTrazabilidadDTO(TrazabilidadDTO trazabilidadDTO) {
        this.trazabilidadDTO = trazabilidadDTO;
    }

    public HistorialClinicoDTO getHistorialClinicoDTO() {
        return historialClinicoDTO;
    }

    public void setHistorialClinicoDTO(HistorialClinicoDTO historialClinicoDTO) {
        this.historialClinicoDTO = historialClinicoDTO;
    }
}
