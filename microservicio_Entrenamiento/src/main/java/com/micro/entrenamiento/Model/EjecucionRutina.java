package com.micro.entrenamiento.Model;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import com.micro.entrenamiento.Model.Enum.EstadoEjecucion;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.SequenceGenerator;
import jakarta.persistence.Table;

@Entity
@Table(name = "Tb_Ejecucion_Rutina")
public class EjecucionRutina {

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "ejecucion_rutina_seq")
    @SequenceGenerator(name = "ejecucion_rutina_seq", sequenceName = "ejecucion_rutina_seq", allocationSize = 1)
    @Column(name = "eje_rut_id")
    private Long id;

    @Column(name = "rut_eje_id", nullable = false)
    private Long rutEjeId;

    @Column(name = "per_id", nullable = false)
    private Long perId;

    @Column(name = "eje_rut_fecha", nullable = false)
    private LocalDateTime fecha;

    @Column(name = "eje_rut_series_realizadas")
    private Integer seriesRealizadas;

    @Column(name = "eje_rut_repeticiones_realizadas")
    private Integer repeticionesRealizadas;

    @Column(name = "eje_rut_peso_real", precision = 6, scale = 2)
    private BigDecimal pesoReal;

    @Column(name = "eje_rut_descanso_real")
    private Integer descansoReal;

    @Column(name = "eje_rut_tiempo_real")
    private Integer tiempoReal;

    @jakarta.persistence.Enumerated(jakarta.persistence.EnumType.STRING)
    @Column(name = "eje_rut_estado", nullable = false)
    private EstadoEjecucion estado;

    public EjecucionRutina() {
    }

    public EjecucionRutina(Long id, Long rutEjeId, Long perId, LocalDateTime fecha, Integer seriesRealizadas,
            Integer repeticionesRealizadas, BigDecimal pesoReal, Integer descansoReal,
            Integer tiempoReal, EstadoEjecucion estado) {
        this.id = id;
        this.rutEjeId = rutEjeId;
        this.perId = perId;
        this.fecha = fecha;
        this.seriesRealizadas = seriesRealizadas;
        this.repeticionesRealizadas = repeticionesRealizadas;
        this.pesoReal = pesoReal;
        this.descansoReal = descansoReal;
        this.tiempoReal = tiempoReal;
        this.estado = estado;
    }
    

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getRutEjeId() {
        return rutEjeId;
    }

    public void setRutEjeId(Long rutEjeId) {
        this.rutEjeId = rutEjeId;
    }

    public Long getPerId() {
        return perId;
    }

    public void setPerId(Long perId) {
        this.perId = perId;
    }

    public LocalDateTime getFecha() {
        return fecha;
    }

    public void setFecha(LocalDateTime fecha) {
        this.fecha = fecha;
    }

    public Integer getSeriesRealizadas() {
        return seriesRealizadas;
    }

    public void setSeriesRealizadas(Integer seriesRealizadas) {
        this.seriesRealizadas = seriesRealizadas;
    }

    public Integer getRepeticionesRealizadas() {
        return repeticionesRealizadas;
    }

    public void setRepeticionesRealizadas(Integer repeticionesRealizadas) {
        this.repeticionesRealizadas = repeticionesRealizadas;
    }

    public BigDecimal getPesoReal() {
        return pesoReal;
    }

    public void setPesoReal(BigDecimal pesoReal) {
        this.pesoReal = pesoReal;
    }

    public Integer getDescansoReal() {
        return descansoReal;
    }

    public void setDescansoReal(Integer descansoReal) {
        this.descansoReal = descansoReal;
    }

    public Integer getTiempoReal() {
        return tiempoReal;
    }

    public void setTiempoReal(Integer tiempoReal) {
        this.tiempoReal = tiempoReal;
    }

    public EstadoEjecucion getEstado() {
        return estado;
    }

    public void setEstado(EstadoEjecucion estado) {
        this.estado = estado;
    }
}