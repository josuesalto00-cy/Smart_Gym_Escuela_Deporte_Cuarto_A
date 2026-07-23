package com.micro.nutricion.Model;

import com.micro.nutricion.Enums.DiaSemana;
import com.micro.nutricion.Enums.UnidadMedida;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.SequenceGenerator;
import jakarta.persistence.Table;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.LocalTime;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "Tb_Plan_Comida")
@Getter
@Setter
public class PlanComida {

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "plan_comida_seq")
    @SequenceGenerator(name = "plan_comida_seq", sequenceName = "plan_comida_seq", allocationSize = 1)
    @Column(name = "plan_com_id")
    private Long id;

    @Column(name = "pla_id", nullable = false)
    private Long planAlimentacionId;

    @Column(name = "com_id", nullable = false)
    private Long comidaId;

    @Enumerated(EnumType.STRING)
    @Column(name = "plan_com_dia_semana", nullable = false)
    private DiaSemana diaSemana;

    @Column(name = "plan_com_horario", nullable = false)
    private LocalTime horario;

    @Column(name = "plan_com_cantidad_por_porcion", nullable = false, precision = 6, scale = 2)
    private BigDecimal cantidadPorPorcion;

    @Enumerated(EnumType.STRING)
    @Column(name = "plan_com_unidad_medida", nullable = false)
    private UnidadMedida unidadMedida;

    @Column(name = "plan_com_fecha_creacion", nullable = false, updatable = false)
    private LocalDateTime fechaCreacion;

    @Column(name = "plan_com_fecha_seguimiento", nullable = false)
    private LocalDateTime fechaSeguimiento;

    @PrePersist
    public void prePersist() {
        LocalDateTime now = LocalDateTime.now();
        this.fechaCreacion = now;
        this.fechaSeguimiento = now;
    }

    @PreUpdate
    public void preUpdate() {
        this.fechaSeguimiento = LocalDateTime.now();
    }
}
