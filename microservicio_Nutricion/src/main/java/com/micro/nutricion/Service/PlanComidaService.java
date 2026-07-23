package com.micro.nutricion.Service;

import com.micro.nutricion.DAO.PlanAlimentacionDAO;
import com.micro.nutricion.DAO.PlanComidaDAO;
import com.micro.nutricion.Enums.DiaSemana;
import com.micro.nutricion.Enums.EstadoPlan;
import com.micro.nutricion.Model.PlanAlimentacion;
import com.micro.nutricion.Model.PlanComida;
import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class PlanComidaService {

    @Autowired
    private PlanComidaDAO _planComidaDAO;

    @Autowired
    private PlanAlimentacionDAO _planAlimentacionDAO;

    public List<PlanComida> listarPorPlanId(Long planAlimentacionId) {
        return _planComidaDAO.findByPlanAlimentacionId(planAlimentacionId);
    }

    public List<PlanComida> listarPorPlanIdYDia(Long planAlimentacionId, DiaSemana diaSemana) {
        return _planComidaDAO.findByPlanAlimentacionIdAndDiaSemana(planAlimentacionId, diaSemana);
    }

    // Regla 3: No se pueden agregar comidas a un plan FINALIZADO
    // Regla 5: La cantidad por porción debe ser mayor que cero
    @Transactional
    public PlanComida crear(PlanComida planComida) {
        // Validar que el plan exista y no esté finalizado
        validarPlanNoFinalizado(planComida.getPlanAlimentacionId());

        // Regla 5: La cantidad por porción debe ser mayor que cero
        if (planComida.getCantidadPorPorcion() == null || planComida.getCantidadPorPorcion().compareTo(BigDecimal.ZERO) <= 0) {
            throw new RuntimeException("La cantidad por porción debe ser mayor que cero");
        }

        return _planComidaDAO.save(planComida);
    }

    // Regla 3: No se pueden modificar comidas de un plan FINALIZADO
    // Regla 5: Validar cantidad
    @Transactional
    public PlanComida actualizar(PlanComida planComida) {
        Optional<PlanComida> existente = _planComidaDAO.findById(planComida.getId());
        if (existente.isEmpty()) {
            throw new RuntimeException("PlanComida no encontrado con id: " + planComida.getId());
        }

        // Validar que el plan no esté finalizado
        Long planId = existente.get().getPlanAlimentacionId();
        validarPlanNoFinalizado(planId);

        // Regla 5: Validar cantidad
        if (planComida.getCantidadPorPorcion() == null || planComida.getCantidadPorPorcion().compareTo(BigDecimal.ZERO) <= 0) {
            throw new RuntimeException("La cantidad por porción debe ser mayor que cero");
        }

        return _planComidaDAO.save(planComida);
    }

    // Regla 3: No se pueden eliminar comidas de un plan FINALIZADO
    @Transactional
    public void eliminar(Long id) {
        Optional<PlanComida> planComida = _planComidaDAO.findById(id);
        if (planComida.isEmpty()) {
            throw new RuntimeException("PlanComida no encontrado con id: " + id);
        }

        // Validar que el plan no esté finalizado
        Long planId = planComida.get().getPlanAlimentacionId();
        validarPlanNoFinalizado(planId);

        _planComidaDAO.deleteById(id);
    }

    @Transactional
    public void eliminarTodasPorPlanId(Long planAlimentacionId) {
        validarPlanNoFinalizado(planAlimentacionId);
        _planComidaDAO.deleteByPlanAlimentacionId(planAlimentacionId);
    }

    // Método privado: Validar que el plan no esté finalizado
    private void validarPlanNoFinalizado(Long planId) {
        Optional<PlanAlimentacion> plan = _planAlimentacionDAO.findById(planId);
        if (plan.isEmpty()) {
            throw new RuntimeException("Plan no encontrado con id: " + planId);
        }
        if (plan.get().getEstado() == EstadoPlan.FINALIZADO) {
            throw new RuntimeException("No se pueden realizar operaciones en un plan FINALIZADO");
        }
    }
}
