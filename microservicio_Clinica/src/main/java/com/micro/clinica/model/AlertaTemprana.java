package com.micro.clinica.model;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import com.micro.clinica.model.enums.AlertaOrigen;
import com.micro.clinica.model.enums.AlertaTipo;

import jakarta.persistence.*;

@Entity
@Table(name = "Tb_Alerta_Temprana")
public class AlertaTemprana {

    @Id
    @SequenceGenerator(name = "seq_ale_id", sequenceName = "seq_ale_id", allocationSize = 1)
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "seq_ale_id")
    @Column(name = "ale_id")
    private Long aleId;

    @Column(name = "exp_id", nullable = false)
    private Long expId;

    @Enumerated(EnumType.STRING)
    @Column(name = "ale_origen", nullable = false)
    private AlertaOrigen aleOrigen;

    @Column(name = "ale_pro_id")
    private Long aleProId;

    @Enumerated(EnumType.STRING)
    @Column(name = "ale_tipo", nullable = false)
    private AlertaTipo aleTipo;

    @Column(name = "ale_reporte_sesion")
    private Integer aleReporteSesion;

    @Column(name = "ale_frecuencia_cardiaca_ejercicio")
    private Integer aleFrecuenciaCardiacaEjercicio;

    @Column(name = "ale_volumen_semanal", precision = 5, scale = 2)
    private BigDecimal aleVolumenSemanal;

    @Column(name = "ale_atendida", nullable = false)
    private Boolean aleAtendida;

    @Column(name = "ale_fecha", nullable = false)
    private LocalDateTime aleFecha;

    @Column(name = "ale_referencia_id")
    private Long aleReferenciaId;

    public AlertaTemprana() {
    }

    public Long getAleId() {
        return aleId;
    }

    public void setAleId(Long aleId) {
        this.aleId = aleId;
    }

    public Long getExpId() {
        return expId;
    }

    public void setExpId(Long expId) {
        this.expId = expId;
    }

    public AlertaOrigen getAleOrigen() {
        return aleOrigen;
    }

    public void setAleOrigen(AlertaOrigen aleOrigen) {
        this.aleOrigen = aleOrigen;
    }

    public Long getAleProId() {
        return aleProId;
    }

    public void setAleProId(Long aleProId) {
        this.aleProId = aleProId;
    }

    public AlertaTipo getAleTipo() {
        return aleTipo;
    }

    public void setAleTipo(AlertaTipo aleTipo) {
        this.aleTipo = aleTipo;
    }

    public Integer getAleReporteSesion() {
        return aleReporteSesion;
    }

    public void setAleReporteSesion(Integer aleReporteSesion) {
        this.aleReporteSesion = aleReporteSesion;
    }

    public Integer getAleFrecuenciaCardiacaEjercicio() {
        return aleFrecuenciaCardiacaEjercicio;
    }

    public void setAleFrecuenciaCardiacaEjercicio(Integer aleFrecuenciaCardiacaEjercicio) {
        this.aleFrecuenciaCardiacaEjercicio = aleFrecuenciaCardiacaEjercicio;
    }

    public BigDecimal getAleVolumenSemanal() {
        return aleVolumenSemanal;
    }

    public void setAleVolumenSemanal(BigDecimal aleVolumenSemanal) {
        this.aleVolumenSemanal = aleVolumenSemanal;
    }

    public Boolean getAleAtendida() {
        return aleAtendida;
    }

    public void setAleAtendida(Boolean aleAtendida) {
        this.aleAtendida = aleAtendida;
    }

    public LocalDateTime getAleFecha() {
        return aleFecha;
    }

    public void setAleFecha(LocalDateTime aleFecha) {
        this.aleFecha = aleFecha;
    }

    public Long getAleReferenciaId() {
        return aleReferenciaId;
    }

    public void setAleReferenciaId(Long aleReferenciaId) {
        this.aleReferenciaId = aleReferenciaId;
    }

}
