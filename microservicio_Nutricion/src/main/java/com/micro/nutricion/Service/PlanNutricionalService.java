package com.micro.nutricion.Service;

import com.micro.nutricion.DAO.PlanNutricionalRepository;
import com.micro.nutricion.Model.PlanNutricional;
import com.micro.nutricion.Model.PlanNutricionalDTO;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class PlanNutricionalService {

    private final PlanNutricionalRepository _planNutricionalRepository;

    @Transactional
    public void guardar(PlanNutricionalDTO dto) {
        Long perId = dto.getPersonaId();

        PlanNutricional plan = _planNutricionalRepository.findByPersonaId(perId)
                .orElse(new PlanNutricional());

        plan.setPersonaId(perId);
        plan.setTitulo(dto.getTitulo());
        plan.setObjetivo(dto.getObjetivo());
        plan.setPrincipiosClave(dto.getPrincipiosClave());
        plan.setEjemploDiaAlimentacion(dto.getEjemploDiaAlimentacion());
        plan.setJustificacion(dto.getJustificacion());

        _planNutricionalRepository.save(plan);
    }

    @Transactional(readOnly = true)
    public PlanNutricionalDTO obtenerPorPersona(Long perId) {
        PlanNutricional plan = _planNutricionalRepository.findByPersonaId(perId)
                .orElseThrow(() -> new RuntimeException(
                        "No existe plan nutricional para la persona con id: " + perId));

        PlanNutricionalDTO dto = new PlanNutricionalDTO();
        dto.setTitulo(plan.getTitulo());
        dto.setObjetivo(plan.getObjetivo());
        dto.setPrincipiosClave(plan.getPrincipiosClave());
        dto.setEjemploDiaAlimentacion(plan.getEjemploDiaAlimentacion());
        dto.setJustificacion(plan.getJustificacion());

        return dto;
    }
}
