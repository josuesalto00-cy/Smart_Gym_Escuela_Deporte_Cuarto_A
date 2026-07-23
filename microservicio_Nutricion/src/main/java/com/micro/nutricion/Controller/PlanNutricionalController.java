package com.micro.nutricion.Controller;

import com.micro.nutricion.Model.PlanNutricionalDTO;
import com.micro.nutricion.Service.PlanNutricionalService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/plan-nutricional")
@CrossOrigin(origins = "http://localhost:3000")
@RequiredArgsConstructor
public class PlanNutricionalController {

    private final PlanNutricionalService _planNutricionalService;

    @PostMapping
    public ResponseEntity<Void> guardar(

            @RequestBody PlanNutricionalDTO dto) {
        _planNutricionalService.guardar(dto);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/{perId}")
    public ResponseEntity<PlanNutricionalDTO> obtenerPorPersona(@PathVariable Long perId) {
        PlanNutricionalDTO dto = _planNutricionalService.obtenerPorPersona(perId);
        return ResponseEntity.ok(dto);
    }
}
