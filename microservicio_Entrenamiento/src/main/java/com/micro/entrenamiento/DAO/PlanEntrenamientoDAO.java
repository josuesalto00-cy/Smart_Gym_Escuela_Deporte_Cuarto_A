package com.micro.entrenamiento.DAO;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.micro.entrenamiento.Model.Enum.EstadoPlan;
import com.micro.entrenamiento.Model.PlanEntrenamiento;

public interface PlanEntrenamientoDAO extends JpaRepository<PlanEntrenamiento, Long> {

    List<PlanEntrenamiento> findByPerIdAndPlaEstado(Long perId, EstadoPlan plaEstado);

    List<PlanEntrenamiento> findByPlaEstadoBorrarFalse();

    PlanEntrenamiento findFirstByPerIdOrderByIdDesc(Long perId);
}
