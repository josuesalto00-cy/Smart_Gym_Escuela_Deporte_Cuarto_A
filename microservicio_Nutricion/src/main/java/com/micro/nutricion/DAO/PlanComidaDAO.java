package com.micro.nutricion.DAO;

import com.micro.nutricion.Enums.DiaSemana;
import com.micro.nutricion.Model.PlanComida;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PlanComidaDAO extends JpaRepository<PlanComida, Long> {

    List<PlanComida> findByPlanAlimentacionId(Long planAlimentacionId);

    List<PlanComida> findByPlanAlimentacionIdAndDiaSemana(Long planAlimentacionId, DiaSemana diaSemana);

    void deleteByPlanAlimentacionId(Long planAlimentacionId);
}
