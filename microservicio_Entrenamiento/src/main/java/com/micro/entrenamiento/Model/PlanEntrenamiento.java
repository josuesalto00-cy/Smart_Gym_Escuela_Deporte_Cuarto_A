package com.micro.entrenamiento.Model;

import java.time.LocalDate;

import com.micro.entrenamiento.Model.Enum.EstadoPlan;
import com.micro.entrenamiento.Model.Enum.NivelUsuario;
import com.micro.entrenamiento.Model.Enum.OrigenPlan;
import com.micro.entrenamiento.Model.Enum.UnidadDuracion;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.SequenceGenerator;
import jakarta.persistence.Table;

import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "Tb_Plan_Entrenamiento")
@Getter
@Setter
public class PlanEntrenamiento {

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "plan_entrenamiento_seq")
    @SequenceGenerator(
        name = "plan_entrenamiento_seq",
        sequenceName = "plan_entrenamiento_seq",
        allocationSize = 1
    )
    @Column(name = "pla_id")
    private Long id;

    @Column(name = "per_id", nullable = false)
    private Long perId;

    @Enumerated(EnumType.STRING)
    @Column(name = "pla_origen", nullable = false)
    private OrigenPlan plaOrigen;

    @Column(name = "ent_id")
    private Long entId;

    @Column(name = "pla_aprobado_por")
    private Long plaAprobadoPor;

    @Column(name = "pla_objetivo", nullable = false, length = 100)
    private String plaObjetivo;

    @Enumerated(EnumType.STRING)
    @Column(name = "pla_nivel", nullable = false)
    private NivelUsuario plaNivel;

    @Column(name = "pla_duracion", nullable = false)
    private Integer plaDuracion;

    @Enumerated(EnumType.STRING)
    @Column(name = "pla_unidad_duracion", nullable = false)
    private UnidadDuracion plaUnidadDuracion;

    @Column(name = "pla_fecha_inicio", nullable = false)
    private LocalDate plaFechaInicio;

    @Column(name = "pla_fecha_fin", nullable = false)
    private LocalDate plaFechaFin;

    @Enumerated(EnumType.STRING)
    @Column(name = "pla_estado", nullable = false)
    private EstadoPlan plaEstado;

    @Column(name = "pla_estado_borrar", nullable = false)
    private Boolean plaEstadoBorrar;

    @Column(name = "pla_observaciones")
    private String plaObservaciones;
}
