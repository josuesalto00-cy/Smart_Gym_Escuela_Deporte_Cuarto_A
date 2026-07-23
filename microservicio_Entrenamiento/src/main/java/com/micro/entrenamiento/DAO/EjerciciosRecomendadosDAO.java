package com.micro.entrenamiento.DAO;

import org.springframework.data.jpa.repository.JpaRepository;

import com.micro.entrenamiento.DTO.EjerciciosRecomendados;

public interface EjerciciosRecomendadosDAO extends JpaRepository<EjerciciosRecomendados, Long> {
}
