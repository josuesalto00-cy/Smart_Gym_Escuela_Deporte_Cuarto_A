package com.micro.entrenamiento.DTO;

import java.util.List;

import jakarta.persistence.CascadeType;
import jakarta.persistence.CollectionTable;
import jakarta.persistence.Column;
import jakarta.persistence.ElementCollection;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import jakarta.persistence.JoinColumn;

@Entity
@Table(name = "plan_entrenamiento")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PlanEntrenamiento {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String titulo;

    private String objetivo;

    private String frecuencia;

    @ElementCollection
    @CollectionTable(
            name = "estructura_sesion",
            joinColumns = @JoinColumn(name = "plan_id")
    )
    @Column(name = "etapa")
    private List<String> estructuraSesion;

    @OneToMany(mappedBy = "planEntrenamiento",
            cascade = CascadeType.ALL,
            orphanRemoval = true)
    private List<DiaEntrenamiento> dias;
}