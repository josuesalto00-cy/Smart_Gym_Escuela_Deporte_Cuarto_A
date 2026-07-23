package com.micro.clinica.model;

import java.time.LocalDate;
import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.SequenceGenerator;
import jakarta.persistence.Table;

@Entity
@Table(name = "Tb_Expediente")
public class Expediente {

    @Id
    @SequenceGenerator(name = "seq_exp_id", sequenceName = "seq_exp_id", allocationSize = 1)
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "seq_exp_id")
    @Column(name = "exp_id")
    private Long expId;

    @Column(name = "per_id", nullable = false, unique = true)
    private Long perId;

    @Column(name = "exp_fecha_apertura", nullable = false)
    private LocalDate expFechaApertura;

    @Column(name = "exp_apto_entrenar", nullable = false)
    private Boolean expAptoEntrenar;

    @Column(name = "exp_observaciones", length = 500)
    private String expObservaciones;

    @Column(name = "exp_proxima_revision")
    private LocalDate expProximaRevision;

    @Column(name = "exp_fecha_actualizacion", nullable = false)
    private LocalDateTime expFechaActualizacion;

    @Column(name = "exp_estado_borrar", nullable = false)
    private Boolean expEstadoBorrar;

    public Expediente() {
    }

    public Long getExpId() {
        return expId;
    }

    public void setExpId(Long expId) {
        this.expId = expId;
    }

    public Long getPerId() {
        return perId;
    }

    public void setPerId(Long perId) {
        this.perId = perId;
    }

    public LocalDate getExpFechaApertura() {
        return expFechaApertura;
    }

    public void setExpFechaApertura(LocalDate expFechaApertura) {
        this.expFechaApertura = expFechaApertura;
    }

    public Boolean getExpAptoEntrenar() {
        return expAptoEntrenar;
    }

    public void setExpAptoEntrenar(Boolean expAptoEntrenar) {
        this.expAptoEntrenar = expAptoEntrenar;
    }

    public String getExpObservaciones() {
        return expObservaciones;
    }

    public void setExpObservaciones(String expObservaciones) {
        this.expObservaciones = expObservaciones;
    }

    public LocalDate getExpProximaRevision() {
        return expProximaRevision;
    }

    public void setExpProximaRevision(LocalDate expProximaRevision) {
        this.expProximaRevision = expProximaRevision;
    }

    public LocalDateTime getExpFechaActualizacion() {
        return expFechaActualizacion;
    }

    public void setExpFechaActualizacion(LocalDateTime expFechaActualizacion) {
        this.expFechaActualizacion = expFechaActualizacion;
    }

    public Boolean getExpEstadoBorrar() {
        return expEstadoBorrar;
    }

    public void setExpEstadoBorrar(Boolean expEstadoBorrar) {
        this.expEstadoBorrar = expEstadoBorrar;
    }
}
