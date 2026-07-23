package com.micro.clinica.model;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.SequenceGenerator;
import jakarta.persistence.Table;

@Entity
@Table(name = "Tb_Trazabilidad_Fisica")
public class TrazabilidadFisica {

    @Id
    @SequenceGenerator(name = "seq_tra_id", sequenceName = "seq_tra_id", allocationSize = 1)
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "seq_tra_id")
    @Column(name = "tra_id")
    private Long traId;

    @Column(name = "tra_pro_id", nullable = false)
    private Long traProId;

    @Column(name = "tra_exp_id", nullable = false)
    private Long expId;

    @Column(name = "tra_fecha_medicion", nullable = false)
    private LocalDateTime traFechaMedicion;

    @Column(name = "tra_peso", nullable = false, precision = 5, scale = 2)
    private BigDecimal traPeso;

    @Column(name = "tra_estatura", nullable = false, precision = 4, scale = 2)
    private BigDecimal traEstatura;

    @Column(name = "tra_imc", nullable = false, precision = 5, scale = 2)
    private BigDecimal traImc;

    @Column(name = "tra_perimetro_abdominal", precision = 5, scale = 2)
    private BigDecimal traPerimetroAbdominal;

    @Column(name = "tra_perimetro_cadera", precision = 5, scale = 2)
    private BigDecimal traPerimetroCadera;

    @Column(name = "tra_porcentaje_grasa", precision = 5, scale = 2)
    private BigDecimal traPorcentajeGrasa;

    @Column(name = "tra_porcentaje_musculo", precision = 5, scale = 2)
    private BigDecimal traPorcentajeMusculo;

    @Column(name = "tra_presion_sistolica")
    private Integer traPresionSistolica;

    @Column(name = "tra_presion_diastolica")
    private Integer traPresionDiastolica;

    @Column(name = "tra_frecuencia_cardiaca")
    private Integer traFrecuenciaCardiaca;

    @Column(name = "tra_saturacion_oxigeno", precision = 5, scale = 2)
    private BigDecimal traSaturacionOxigeno;

    @Column(name = "tra_estado_borrar", nullable = false)
    private Boolean traEstadoBorrar;

    public TrazabilidadFisica() {
    }

    public Long getTraId() {
        return traId;
    }

    public void setTraId(Long traId) {
        this.traId = traId;
    }

    public Long getTraProId() {
        return traProId;
    }

    public void setTraProId(Long traProId) {
        this.traProId = traProId;
    }

    public Long getExpId() {
        return expId;
    }

    public void setExpId(Long expId) {
        this.expId = expId;
    }

    public LocalDateTime getTraFechaMedicion() {
        return traFechaMedicion;
    }

    public void setTraFechaMedicion(LocalDateTime traFechaMedicion) {
        this.traFechaMedicion = traFechaMedicion;
    }

    public BigDecimal getTraPeso() {
        return traPeso;
    }

    public void setTraPeso(BigDecimal traPeso) {
        this.traPeso = traPeso;
    }

    public BigDecimal getTraEstatura() {
        return traEstatura;
    }

    public void setTraEstatura(BigDecimal traEstatura) {
        this.traEstatura = traEstatura;
    }

    public BigDecimal getTraImc() {
        return traImc;
    }

    public void setTraImc(BigDecimal traImc) {
        this.traImc = traImc;
    }

    public BigDecimal getTraPerimetroAbdominal() {
        return traPerimetroAbdominal;
    }

    public void setTraPerimetroAbdominal(BigDecimal traPerimetroAbdominal) {
        this.traPerimetroAbdominal = traPerimetroAbdominal;
    }

    public BigDecimal getTraPerimetroCadera() {
        return traPerimetroCadera;
    }

    public void setTraPerimetroCadera(BigDecimal traPerimetroCadera) {
        this.traPerimetroCadera = traPerimetroCadera;
    }

    public BigDecimal getTraPorcentajeGrasa() {
        return traPorcentajeGrasa;
    }

    public void setTraPorcentajeGrasa(BigDecimal traPorcentajeGrasa) {
        this.traPorcentajeGrasa = traPorcentajeGrasa;
    }

    public BigDecimal getTraPorcentajeMusculo() {
        return traPorcentajeMusculo;
    }

    public void setTraPorcentajeMusculo(BigDecimal traPorcentajeMusculo) {
        this.traPorcentajeMusculo = traPorcentajeMusculo;
    }

    public Integer getTraPresionSistolica() {
        return traPresionSistolica;
    }

    public void setTraPresionSistolica(Integer traPresionSistolica) {
        this.traPresionSistolica = traPresionSistolica;
    }

    public Integer getTraPresionDiastolica() {
        return traPresionDiastolica;
    }

    public void setTraPresionDiastolica(Integer traPresionDiastolica) {
        this.traPresionDiastolica = traPresionDiastolica;
    }

    public Integer getTraFrecuenciaCardiaca() {
        return traFrecuenciaCardiaca;
    }

    public void setTraFrecuenciaCardiaca(Integer traFrecuenciaCardiaca) {
        this.traFrecuenciaCardiaca = traFrecuenciaCardiaca;
    }

    public BigDecimal getTraSaturacionOxigeno() {
        return traSaturacionOxigeno;
    }

    public void setTraSaturacionOxigeno(BigDecimal traSaturacionOxigeno) {
        this.traSaturacionOxigeno = traSaturacionOxigeno;
    }

    public Boolean getTraEstadoBorrar() {
        return traEstadoBorrar;
    }

    public void setTraEstadoBorrar(Boolean traEstadoBorrar) {
        this.traEstadoBorrar = traEstadoBorrar;
    }
}
