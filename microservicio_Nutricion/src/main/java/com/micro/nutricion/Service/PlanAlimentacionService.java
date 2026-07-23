package com.micro.nutricion.Service;

import com.micro.nutricion.DAO.PlanAlimentacionDAO;
import com.micro.nutricion.DTO.ServiceConsultaPersona;
import com.micro.nutricion.DTO.ServiceConsultaProfesional;
import com.micro.nutricion.Enums.EstadoPlan;
import com.micro.nutricion.Enums.OrigenPlan;
import com.micro.nutricion.Model.PlanAlimentacion;
import java.util.List;
import java.util.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class PlanAlimentacionService {

    @Autowired
    private PlanAlimentacionDAO _planAlimentacionDAO;

    @Autowired
    private ServiceConsultaPersona _serviceConsultaPersona;

    @Autowired
    private ServiceConsultaProfesional _serviceConsultaProfesional;

    // Regla 1: Un cliente puede tener múltiples planes históricos
    public List<PlanAlimentacion> listar() {
        return _planAlimentacionDAO.findAll();
    }

    public Optional<PlanAlimentacion> obtenerPorId(Long id) {
        return _planAlimentacionDAO.findById(id);
    }

    public List<PlanAlimentacion> obtenerPorPersonaId(Long personaId) {
        return _planAlimentacionDAO.findByPersonaIdOrderByFechaCreacionDesc(personaId);
    }

    // Regla 2: Solo un plan puede estar ACTIVO simultáneamente
    public Optional<PlanAlimentacion> obtenerPlanActivo(Long personaId) {
        return _planAlimentacionDAO.findByPersonaIdAndEstado(personaId, EstadoPlan.ACTIVO);
    }

    public List<PlanAlimentacion> obtenerPorEstado(EstadoPlan estado) {
        return _planAlimentacionDAO.findByEstado(estado);
    }

    public List<PlanAlimentacion> obtenerPorNutricionistaId(Long nutricionistaId) {
        return _planAlimentacionDAO.findByNutricionistaId(nutricionistaId);
    }

    // Reglas 4, 6, 7, 8: Validaciones al crear plan
    @Transactional
    public PlanAlimentacion crear(PlanAlimentacion plan) {
        // Validar que la persona existe en el microservicio de personas
        if (_serviceConsultaPersona.obtenerPersonaPorId(plan.getPersonaId()) == null) {
            throw new RuntimeException("La persona con id " + plan.getPersonaId() + " no existe");
        }

        // Regla 4: La fecha fin debe ser posterior a la fecha inicio
        if (plan.getFechaFin() != null && plan.getFechaFin().isBefore(plan.getFechaInicio())) {
            throw new RuntimeException("La fecha de fin debe ser posterior a la fecha de inicio");
        }

        // Regla 8: Registrar el origen del plan
        if (plan.getOrigen() == null) {
            plan.setOrigen(OrigenPlan.PROFESIONAL);
        }

        // Regla 7: Planes generados por IA requieren validación del nutricionista
        if (plan.getOrigen() == OrigenPlan.IA && plan.getNutricionistaId() == null) {
            throw new RuntimeException("Los planes generados por IA requieren un nutricionista responsable para validación");
        }

        // Validar que el profesional existe en el microservicio de profesionales
        if (plan.getNutricionistaId() != null && _serviceConsultaProfesional.obtenerProfesionalPorId(plan.getNutricionistaId()) == null) {
            throw new RuntimeException("El profesional con id " + plan.getNutricionistaId() + " no existe");
        }

        plan.setEstado(EstadoPlan.ACTIVO);

        // Regla 2: Desactivar otros planes activos del mismo cliente
        desactivarPlanesActivos(plan.getPersonaId());

        return _planAlimentacionDAO.save(plan);
    }

    // Regla 3: No se pueden modificar planes FINALIZADOS
    // Regla 8: Registrar origen
    @Transactional
    public PlanAlimentacion actualizar(PlanAlimentacion plan) {
        Optional<PlanAlimentacion> existente = _planAlimentacionDAO.findById(plan.getId());
        if (existente.isEmpty()) {
            throw new RuntimeException("Plan no encontrado con id: " + plan.getId());
        }

        // Validar que la persona existe en el microservicio de personas
        if (_serviceConsultaPersona.obtenerPersonaPorId(plan.getPersonaId()) == null) {
            throw new RuntimeException("La persona con id " + plan.getPersonaId() + " no existe");
        }

        // Validar que el profesional existe en el microservicio de profesionales
        if (plan.getNutricionistaId() != null && _serviceConsultaProfesional.obtenerProfesionalPorId(plan.getNutricionistaId()) == null) {
            throw new RuntimeException("El profesional con id " + plan.getNutricionistaId() + " no existe");
        }

        // Regla 3: No se pueden modificar planes FINALIZADOS
        if (existente.get().getEstado() == EstadoPlan.FINALIZADO) {
            throw new RuntimeException("No se puede modificar un plan FINALIZADO");
        }

        // Regla 4: Validar fechas
        if (plan.getFechaFin() != null && plan.getFechaFin().isBefore(plan.getFechaInicio())) {
            throw new RuntimeException("La fecha de fin debe ser posterior a la fecha de inicio");
        }

        return _planAlimentacionDAO.save(plan);
    }

    // Regla 2: Activar un plan desactiva los demás del mismo cliente
    // Regla 11: Cada nuevo plan crea un registro nuevo, nunca sobrescribe
    @Transactional
    public PlanAlimentacion activarPlan(Long planId) {
        Optional<PlanAlimentacion> planOpt = _planAlimentacionDAO.findById(planId);
        if (planOpt.isEmpty()) {
            throw new RuntimeException("Plan no encontrado con id: " + planId);
        }

        PlanAlimentacion plan = planOpt.get();

        if (plan.getEstado() == EstadoPlan.FINALIZADO) {
            throw new RuntimeException("No se puede activar un plan FINALIZADO");
        }

        // Desactivar otros planes activos del mismo cliente
        desactivarPlanesActivos(plan.getPersonaId());

        plan.setEstado(EstadoPlan.ACTIVO);
        return _planAlimentacionDAO.save(plan);
    }

    // Regla 3: Finalizar plan
    @Transactional
    public PlanAlimentacion finalizarPlan(Long planId) {
        Optional<PlanAlimentacion> planOpt = _planAlimentacionDAO.findById(planId);
        if (planOpt.isEmpty()) {
            throw new RuntimeException("Plan no encontrado con id: " + planId);
        }

        PlanAlimentacion plan = planOpt.get();
        plan.setEstado(EstadoPlan.FINALIZADO);
        return _planAlimentacionDAO.save(plan);
    }

    // Suspender plan
    @Transactional
    public PlanAlimentacion suspenderPlan(Long planId) {
        Optional<PlanAlimentacion> planOpt = _planAlimentacionDAO.findById(planId);
        if (planOpt.isEmpty()) {
            throw new RuntimeException("Plan no encontrado con id: " + planId);
        }

        PlanAlimentacion plan = planOpt.get();
        plan.setEstado(EstadoPlan.SUSPENDIDO);
        return _planAlimentacionDAO.save(plan);
    }

    // Método privado: Desactivar todos los planes activos de una persona
    private void desactivarPlanesActivos(Long personaId) {
        Optional<PlanAlimentacion> planActivo = _planAlimentacionDAO.findByPersonaIdAndEstado(personaId, EstadoPlan.ACTIVO);
        if (planActivo.isPresent()) {
            PlanAlimentacion plan = planActivo.get();
            plan.setEstado(EstadoPlan.FINALIZADO);
            _planAlimentacionDAO.save(plan);
        }
    }
}
