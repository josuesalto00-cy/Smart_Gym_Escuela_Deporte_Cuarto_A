package com.micro.entrenamiento.Controller;

import java.util.List;
import java.util.Optional;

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

import com.micro.entrenamiento.Model.PlanEntrenamiento;
import com.micro.entrenamiento.Service.PlanEntrenamientoService;

@RestController
@RequestMapping("/api/entrenamiento/plan-entrenamiento")
//@CrossOrigin(origins = "http://localhost:3006")
public class PlanEntrenamientoController {

    @Autowired
    private PlanEntrenamientoService _planEntrenamientoService;

    @GetMapping("/lista")
    public List<PlanEntrenamiento> listar() {
        return _planEntrenamientoService.listar();
    }

    @GetMapping("/buscar/{plaId}")
    public ResponseEntity<PlanEntrenamiento> buscarPorId(@PathVariable Long plaId) {
        PlanEntrenamiento plan = _planEntrenamientoService.buscarPorId(plaId);
        if (plan != null) {
            return ResponseEntity.ok(plan);
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping("/persona/{perId}")
    public ResponseEntity<PlanEntrenamiento> buscarPorPerId(@PathVariable Long perId) {
        PlanEntrenamiento plan = _planEntrenamientoService.buscarPorPerId(perId);
        if (plan != null) {
            return ResponseEntity.ok(plan);
        }
        return ResponseEntity.notFound().build();
    }

    @PostMapping("/crear")
    public PlanEntrenamiento crear(@RequestBody PlanEntrenamiento pPlan) {
        return _planEntrenamientoService.crear(pPlan);
    }

    @PutMapping("/aprobar/{id}/{aprobadoPor}")
    public PlanEntrenamiento aprobar(@PathVariable Long id, @PathVariable Long aprobadoPor) {
        return _planEntrenamientoService.aprobar(id, aprobadoPor);
    }

    @PutMapping("/actualizar")
    public PlanEntrenamiento actualizar(@RequestBody PlanEntrenamiento pPlan) {
        return _planEntrenamientoService.actualizar(pPlan);
    }

    @DeleteMapping("/eliminar/{id}")
    public void eliminar(@PathVariable Long id) {
        _planEntrenamientoService.eliminar(id);
    }
}
