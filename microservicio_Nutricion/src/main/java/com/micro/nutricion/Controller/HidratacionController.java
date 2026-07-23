package com.micro.nutricion.Controller;

import com.micro.nutricion.Model.Hidratacion;
import com.micro.nutricion.Service.HidratacionService;
import java.time.LocalDate;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/nutricion/hidratacion")
@CrossOrigin(origins = "http://localhost:3005")
public class HidratacionController {

    @Autowired
    private HidratacionService _hidratacionService;

    @PostMapping("/registrar")
    public Hidratacion registrar(@RequestBody Hidratacion hidratacion) {
        return _hidratacionService.registrar(hidratacion);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Hidratacion> obtenerPorId(@PathVariable Long id) {
        return _hidratacionService.obtenerPorId(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/persona/{personaId}")
    public List<Hidratacion> obtenerHistorial(@PathVariable Long personaId) {
        return _hidratacionService.obtenerHistorial(personaId);
    }

    @GetMapping("/persona/{personaId}/fecha/{fecha}")
    public ResponseEntity<Hidratacion> obtenerPorPersonaYFecha(
            @PathVariable Long personaId,
            @PathVariable @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate fecha) {
        return _hidratacionService.obtenerPorPersonaYFecha(personaId, fecha)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        _hidratacionService.eliminar(id);
        return ResponseEntity.noContent().build();
    }
}