package com.micro.nutricion.Model;

import jakarta.persistence.Column;
import jakarta.persistence.Convert;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.SequenceGenerator;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "Tb_Plan_Nutricional", uniqueConstraints = {
        @UniqueConstraint(columnNames = {"per_id"})
})
@Getter
@Setter
public class PlanNutricional {

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "plan_nutricional_seq")
    @SequenceGenerator(name = "plan_nutricional_seq", sequenceName = "plan_nutricional_seq", allocationSize = 1)
    @Column(name = "pn_id")
    private Long id;

    @Column(name = "per_id", nullable = false)
    private Long personaId;

    @Column(name = "pn_titulo", nullable = false)
    private String titulo;

    @Column(name = "pn_objetivo", nullable = false)
    private String objetivo;

    @Column(name = "pn_principios_clave", nullable = false, columnDefinition = "jsonb")
    @Convert(converter = PrincipiosClaveConverter.class)
    private List<String> principiosClave;

    @Column(name = "pn_ejemplo_dia_alimentacion", nullable = false, columnDefinition = "jsonb")
    @Convert(converter = EjemploDiaAlimentacionConverter.class)
    private Map<String, String> ejemploDiaAlimentacion;

    @Column(name = "pn_justificacion", nullable = false)
    private String justificacion;

    @Column(name = "pn_fecha_creacion", nullable = false, updatable = false)
    private LocalDateTime fechaCreacion;

    @Column(name = "pn_fecha_actualizacion", nullable = false)
    private LocalDateTime fechaActualizacion;

    @PrePersist
    public void prePersist() {
        LocalDateTime now = LocalDateTime.now();
        this.fechaCreacion = now;
        this.fechaActualizacion = now;
    }

    @PreUpdate
    public void preUpdate() {
        this.fechaActualizacion = LocalDateTime.now();
    }
}
