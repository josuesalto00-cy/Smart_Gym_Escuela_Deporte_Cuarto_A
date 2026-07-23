package com.micro.clinica.model;

import java.time.LocalDate;

import com.micro.clinica.model.enums.HistorialEstado;
import com.micro.clinica.model.enums.HistorialTipo;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.SequenceGenerator;
import jakarta.persistence.Table;

@Entity
@Table(name = "Tb_Historial_Deportivo")
public class HistorialDeportivo {

    @Id
    @SequenceGenerator(name = "seq_his_id", sequenceName = "seq_his_id", allocationSize = 1)
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "seq_his_id")
    @Column(name = "his_id")
    private Long hisId;

    @Column(name = "his_exp_id", nullable = false)
    private Long expId;

    @Enumerated(EnumType.STRING)
    @Column(name = "his_tipo", nullable = false)
    private HistorialTipo hisTipo;

    @Column(name = "his_zona", length = 100)
    private String hisZona;

    @Enumerated(EnumType.STRING)
    @Column(name = "his_estado", nullable = false)
    private HistorialEstado hisEstado;

    @Column(name = "his_fecha_inicio", nullable = false)
    private LocalDate hisFechaInicio;

    @Column(name = "his_fecha_fin")
    private LocalDate hisFechaFin;

    @Column(name = "his_descripcion", nullable = false, length = 500)
    private String hisDescripcion;

    @Column(name = "his_registrado_por", nullable = false)
    private Long hisRegistradoPor;

    @Column(name = "his_estado_borrar", nullable = false)
    private Boolean hisEstadoBorrar;

    @Column(name = "his_fecha_registro", nullable = false)
    private LocalDate hisFechaRegistro;

    public HistorialDeportivo() {
    }

    public Long getHisId() {
        return hisId;
    }

    public void setHisId(Long hisId) {
        this.hisId = hisId;
    }

    public Long getExpId() {
        return expId;
    }

    public void setExpId(Long expId) {
        this.expId = expId;
    }

    public HistorialTipo getHisTipo() {
        return hisTipo;
    }

    public void setHisTipo(HistorialTipo hisTipo) {
        this.hisTipo = hisTipo;
    }

    public String getHisZona() {
        return hisZona;
    }

    public void setHisZona(String hisZona) {
        this.hisZona = hisZona;
    }

    public HistorialEstado getHisEstado() {
        return hisEstado;
    }

    public void setHisEstado(HistorialEstado hisEstado) {
        this.hisEstado = hisEstado;
    }

    public LocalDate getHisFechaInicio() {
        return hisFechaInicio;
    }

    public void setHisFechaInicio(LocalDate hisFechaInicio) {
        this.hisFechaInicio = hisFechaInicio;
    }

    public LocalDate getHisFechaFin() {
        return hisFechaFin;
    }

    public void setHisFechaFin(LocalDate hisFechaFin) {
        this.hisFechaFin = hisFechaFin;
    }

    public String getHisDescripcion() {
        return hisDescripcion;
    }

    public void setHisDescripcion(String hisDescripcion) {
        this.hisDescripcion = hisDescripcion;
    }

    public Long getHisRegistradoPor() {
        return hisRegistradoPor;
    }

    public void setHisRegistradoPor(Long hisRegistradoPor) {
        this.hisRegistradoPor = hisRegistradoPor;
    }

    public Boolean getHisEstadoBorrar() {
        return hisEstadoBorrar;
    }

    public void setHisEstadoBorrar(Boolean hisEstadoBorrar) {
        this.hisEstadoBorrar = hisEstadoBorrar;
    }

    public LocalDate getHisFechaRegistro() {
        return hisFechaRegistro;
    }

    public void setHisFechaRegistro(LocalDate hisFechaRegistro) {
        this.hisFechaRegistro = hisFechaRegistro;
    }

}
