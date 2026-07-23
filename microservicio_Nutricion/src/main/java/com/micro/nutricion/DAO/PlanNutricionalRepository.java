package com.micro.nutricion.DAO;

import com.micro.nutricion.Model.PlanNutricional;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PlanNutricionalRepository extends JpaRepository<PlanNutricional, Long> {

    Optional<PlanNutricional> findByPersonaId(Long personaId);
}
