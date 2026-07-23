package com.micro.entrenamiento.DAO;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.transaction.annotation.Transactional;

import com.micro.entrenamiento.Model.RutinaEjercicio;

public interface RutinaEjercicioDAO extends JpaRepository<RutinaEjercicio, Long> {

    List<RutinaEjercicio> findByRutIdOrderByOrdenAsc(Long rutId);

    @Transactional
    void deleteByRutId(Long rutId);
}
