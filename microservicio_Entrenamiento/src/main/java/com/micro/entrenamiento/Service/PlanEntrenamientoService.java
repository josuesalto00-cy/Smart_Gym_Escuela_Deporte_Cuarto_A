package com.micro.entrenamiento.Service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.micro.entrenamiento.DAO.PlanEntrenamientoDAO;
import com.micro.entrenamiento.DTO.ServiceConsultaEntrenador;
import com.micro.entrenamiento.DTO.ServiceConsultaPersona;
import com.micro.entrenamiento.Model.Enum.EstadoPlan;
import com.micro.entrenamiento.Model.Enum.OrigenPlan;
import com.micro.entrenamiento.Model.PlanEntrenamiento;

@Service
public class PlanEntrenamientoService {

    @Autowired
    private PlanEntrenamientoDAO _planEntrenamientoDAO;

    @Autowired
    private ServiceConsultaPersona _serviceConsultaPersona;

    @Autowired
    private ServiceConsultaEntrenador _serviceConsultaEntrenador;

    public List<PlanEntrenamiento> listar() {
        return _planEntrenamientoDAO.findByPlaEstadoBorrarFalse();
    }

    public PlanEntrenamiento buscarPorId(Long plaId) {
        return _planEntrenamientoDAO.findById(plaId).orElse(null);
    }

    public PlanEntrenamiento buscarPorPerId(Long perId) {
        return _planEntrenamientoDAO.findFirstByPerIdOrderByIdDesc(perId);
    }

    public PlanEntrenamiento crear(PlanEntrenamiento pPlan) {
        if (_serviceConsultaPersona.obtenerPersonaPorId(pPlan.getPerId()) == null) {
            throw new RuntimeException("La persona con ID " + pPlan.getPerId() + " no existe en el microservicio de personas");
        }

        if (pPlan.getEntId() != null && !_serviceConsultaEntrenador.existeEntrenador(pPlan.getEntId())) {
            throw new RuntimeException("El entrenador con ID " + pPlan.getEntId() + " no existe en el microservicio de personas");
        }

        pPlan.setPlaEstadoBorrar(false);

        if (pPlan.getPlaOrigen() == OrigenPlan.IA) {
            pPlan.setPlaEstado(EstadoPlan.PENDIENTE_APROBACION);
            return _planEntrenamientoDAO.save(pPlan);
        }

        pPlan.setPlaEstado(EstadoPlan.ACTIVO);
        PlanEntrenamiento nuevoPlan = _planEntrenamientoDAO.save(pPlan);
        finalizarPlanesActivosAnteriores(nuevoPlan.getPerId(), nuevoPlan.getId());
        return nuevoPlan;
    }

    public PlanEntrenamiento aprobar(Long planId, Long aprobadoPor) {
        PlanEntrenamiento plan = _planEntrenamientoDAO.findById(planId)
                .orElseThrow(() -> new RuntimeException("Plan no encontrado"));

        if (!_serviceConsultaEntrenador.existeEntrenador(aprobadoPor)) {
            throw new RuntimeException("El entrenador con ID " + aprobadoPor + " no existe en el microservicio de personas");
        }

        plan.setPlaAprobadoPor(aprobadoPor);
        plan.setPlaEstado(EstadoPlan.ACTIVO);
        PlanEntrenamiento planAprobado = _planEntrenamientoDAO.save(plan);

        finalizarPlanesActivosAnteriores(planAprobado.getPerId(), planAprobado.getId());
        return planAprobado;
    }

    public PlanEntrenamiento actualizar(PlanEntrenamiento pPlan) {
        return _planEntrenamientoDAO.save(pPlan);
    }

    public void eliminar(Long id) {
        PlanEntrenamiento plan = _planEntrenamientoDAO.findById(id).orElse(null);
        if (plan != null) {
            plan.setPlaEstadoBorrar(true);
            _planEntrenamientoDAO.save(plan);
        }
    }

    private void finalizarPlanesActivosAnteriores(Long perId, Long nuevoPlanId) {
        List<PlanEntrenamiento> activos =
                _planEntrenamientoDAO.findByPerIdAndPlaEstado(perId, EstadoPlan.ACTIVO);

        for (PlanEntrenamiento planActivo : activos) {
            if (!planActivo.getId().equals(nuevoPlanId)) {
                planActivo.setPlaEstado(EstadoPlan.FINALIZADO);
                _planEntrenamientoDAO.save(planActivo);
            }
        }
    }
}
