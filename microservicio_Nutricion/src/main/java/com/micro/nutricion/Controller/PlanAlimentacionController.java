package com.micro.nutricion.Controller;

import com.micro.nutricion.Enums.EstadoPlan;
import com.micro.nutricion.Model.PlanAlimentacion;
import com.micro.nutricion.Service.PlanAlimentacionService;
import java.util.List;
import java.util.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/nutricion/planes")
@CrossOrigin(origins = "http://localhost:3000")
public class PlanAlimentacionController {

    @Autowired
    private PlanAlimentacionService _planAlimentacionService;

    @GetMapping("/lista")
    public List<PlanAlimentacion> listar() {
        return _planAlimentacionService.listar();
    }

    @GetMapping("/{id}")
    public ResponseEntity<PlanAlimentacion> obtenerPorId(@PathVariable Long id) {
        return _planAlimentacionService.obtenerPorId(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/persona/{personaId}")
    public List<PlanAlimentacion> obtenerPorPersonaId(@PathVariable Long personaId) {
        return _planAlimentacionService.obtenerPorPersonaId(personaId);
    }

    @GetMapping("/activos/{personaId}")
    public ResponseEntity<PlanAlimentacion> obtenerPlanActivo(@PathVariable Long personaId) {
        Optional<PlanAlimentacion> plan = _planAlimentacionService.obtenerPlanActivo(personaId);
        return plan.map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/estado/{estado}")
    public List<PlanAlimentacion> obtenerPorEstado(@PathVariable EstadoPlan estado) {
        return _planAlimentacionService.obtenerPorEstado(estado);
    }

    @GetMapping("/nutricionista/{nutricionistaId}")
    public List<PlanAlimentacion> obtenerPorNutricionistaId(@PathVariable Long nutricionistaId) {
        return _planAlimentacionService.obtenerPorNutricionistaId(nutricionistaId);
    }

    @PostMapping("/crear")
    public PlanAlimentacion crear(@RequestBody PlanAlimentacion plan) {
        return _planAlimentacionService.crear(plan);
    }

    @PutMapping("/actualizar")
    public PlanAlimentacion actualizar(@RequestBody PlanAlimentacion plan) {
        return _planAlimentacionService.actualizar(plan);
    }

    @PutMapping("/activar/{id}")
    public PlanAlimentacion activarPlan(@PathVariable Long id) {
        return _planAlimentacionService.activarPlan(id);
    }

    @PutMapping("/finalizar/{id}")
    public PlanAlimentacion finalizarPlan(@PathVariable Long id) {
        return _planAlimentacionService.finalizarPlan(id);
    }

    @PutMapping("/suspender/{id}")
    public PlanAlimentacion suspenderPlan(@PathVariable Long id) {
        return _planAlimentacionService.suspenderPlan(id);
    }
}
