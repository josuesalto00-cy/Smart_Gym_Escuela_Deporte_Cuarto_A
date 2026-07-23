package com.micro.entrenamiento.DTO;

import java.util.List;

import jakarta.persistence.CollectionTable;
import jakarta.persistence.Column;
import jakarta.persistence.ElementCollection;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "ejercicios_recomendados")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class EjerciciosRecomendados {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String titulo;

    @Column(length = 3000)
    private String descripcion;

    @Column(length = 3000)
    private String justificacion;

    @ElementCollection
    @CollectionTable(
            name = "ejercicios_recomendados_lista",
            joinColumns = @JoinColumn(name = "recomendados_id")
    )
    @Column(name = "ejercicio")
    private List<String> lista;
}