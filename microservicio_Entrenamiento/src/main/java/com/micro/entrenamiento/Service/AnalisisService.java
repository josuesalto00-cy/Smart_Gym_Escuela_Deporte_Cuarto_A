package com.micro.entrenamiento.Service;

import java.util.List;

import org.springframework.data.domain.Sort;
import org.springframework.data.domain.Sort.Direction;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.micro.entrenamiento.DAO.ConsejosMejorRendimientoDAO;
import com.micro.entrenamiento.DAO.EjerciciosAEvitarDAO;
import com.micro.entrenamiento.DAO.EjerciciosRecomendadosDAO;
import com.micro.entrenamiento.DAO.PlanEntrenamientoDAO;
import com.micro.entrenamiento.DTO.AnalisisResponseDTO;
import com.micro.entrenamiento.DTO.ConsejosMejorRendimiento;
import com.micro.entrenamiento.DTO.EjerciciosAEvitar;
import com.micro.entrenamiento.DTO.EjerciciosRecomendados;
import com.micro.entrenamiento.Model.PlanEntrenamiento;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AnalisisService {

    private final PlanEntrenamientoDAO planEntrenamientoDAO;
    private final EjerciciosRecomendadosDAO ejerciciosRecomendadosDAO;
    private final EjerciciosAEvitarDAO ejerciciosAEvitarDAO;
    private final ConsejosMejorRendimientoDAO consejosMejorRendimientoDAO;

    @Transactional
    public void guardar(Long perId, AnalisisResponseDTO dto) {
        PlanEntrenamiento plan = dto.getPlanEntrenamientoSemanal();
        plan.setPerId(perId);

        PlanEntrenamiento existente = planEntrenamientoDAO.findFirstByPerIdOrderByIdDesc(perId);
        if (existente != null) {
            plan.setId(existente.getId());
        }
        planEntrenamientoDAO.save(plan);

        if (dto.getEjerciciosRecomendados() != null) {
            List<EjerciciosRecomendados> lista = ejerciciosRecomendadosDAO.findAll(Sort.by(Direction.DESC, "id"));
            if (!lista.isEmpty()) {
                dto.getEjerciciosRecomendados().setId(lista.get(0).getId());
            }
            ejerciciosRecomendadosDAO.save(dto.getEjerciciosRecomendados());
        }

        if (dto.getEjerciciosAEvitar() != null) {
            List<EjerciciosAEvitar> lista = ejerciciosAEvitarDAO.findAll(Sort.by(Direction.DESC, "id"));
            if (!lista.isEmpty()) {
                dto.getEjerciciosAEvitar().setId(lista.get(0).getId());
            }
            ejerciciosAEvitarDAO.save(dto.getEjerciciosAEvitar());
        }

        if (dto.getConsejosParaMejorarRendimiento() != null) {
            List<ConsejosMejorRendimiento> lista = consejosMejorRendimientoDAO.findAll(Sort.by(Direction.DESC, "id"));
            if (!lista.isEmpty()) {
                dto.getConsejosParaMejorarRendimiento().setId(lista.get(0).getId());
            }
            consejosMejorRendimientoDAO.save(dto.getConsejosParaMejorarRendimiento());
        }
    }

    @Transactional(readOnly = true)
    public AnalisisResponseDTO obtenerPorPersona(Long perId) {
        PlanEntrenamiento plan = planEntrenamientoDAO.findFirstByPerIdOrderByIdDesc(perId);
        if (plan == null) {
            throw new RuntimeException("No existe análisis para la persona con ID " + perId);
        }

        AnalisisResponseDTO dto = new AnalisisResponseDTO();
        dto.setPlanEntrenamientoSemanal(plan);

        List<EjerciciosRecomendados> ejRec = ejerciciosRecomendadosDAO.findAll(Sort.by(Direction.DESC, "id"));
        if (!ejRec.isEmpty()) {
            dto.setEjerciciosRecomendados(ejRec.get(0));
        }

        List<EjerciciosAEvitar> ejEvitar = ejerciciosAEvitarDAO.findAll(Sort.by(Direction.DESC, "id"));
        if (!ejEvitar.isEmpty()) {
            dto.setEjerciciosAEvitar(ejEvitar.get(0));
        }

        List<ConsejosMejorRendimiento> consejos = consejosMejorRendimientoDAO.findAll(Sort.by(Direction.DESC, "id"));
        if (!consejos.isEmpty()) {
            dto.setConsejosParaMejorarRendimiento(consejos.get(0));
        }

        return dto;
    }
}
