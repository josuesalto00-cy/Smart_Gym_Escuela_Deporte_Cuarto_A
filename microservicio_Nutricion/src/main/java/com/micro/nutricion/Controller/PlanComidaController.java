package com.micro.nutricion.Controller;

import com.micro.nutricion.Enums.DiaSemana;
import com.micro.nutricion.Model.PlanComida;
import com.micro.nutricion.Service.PlanComidaService;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/nutricion/plan-comidas")
@CrossOrigin(origins = "http://localhost:3000")
public class PlanComidaController {

    @Autowired
    private PlanComidaService _planComidaService;

    @GetMapping("/plan/{planId}")
    public List<PlanComida> listarPorPlanId(@PathVariable Long planId) {
        return _planComidaService.listarPorPlanId(planId);
    }

    @GetMapping("/plan/{planId}/dia/{diaSemana}")
    public List<PlanComida> listarPorPlanIdYDia(
            @PathVariable Long planId,
            @PathVariable DiaSemana diaSemana) {
        return _planComidaService.listarPorPlanIdYDia(planId, diaSemana);
    }

    @PostMapping("/crear")
    public PlanComida crear(@RequestBody PlanComida planComida) {
        return _planComidaService.crear(planComida);
    }

    @PutMapping("/actualizar")
    public PlanComida actualizar(@RequestBody PlanComida planComida) {
        return _planComidaService.actualizar(planComida);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        _planComidaService.eliminar(id);
        return ResponseEntity.noContent().build();
    }
}