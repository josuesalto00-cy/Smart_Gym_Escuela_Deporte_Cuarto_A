package com.micro.entrenamiento.DAO;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.micro.entrenamiento.Model.Rutina;

public interface RutinaDAO extends JpaRepository<Rutina, Long> {

    List<Rutina> findByPlaId(Long plaId);
}
