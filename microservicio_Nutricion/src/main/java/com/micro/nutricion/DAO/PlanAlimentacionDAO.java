package com.micro.nutricion.DAO;

import com.micro.nutricion.Enums.EstadoPlan;
import com.micro.nutricion.Model.PlanAlimentacion;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PlanAlimentacionDAO extends JpaRepository<PlanAlimentacion, Long> {

    List<PlanAlimentacion> findByPersonaIdOrderByFechaCreacionDesc(Long personaId);

    Optional<PlanAlimentacion> findByPersonaIdAndEstado(Long personaId, EstadoPlan estado);

    List<PlanAlimentacion> findByEstado(EstadoPlan estado);

    List<PlanAlimentacion> findByNutricionistaId(Long nutricionistaId);
}
