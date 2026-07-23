package com.smartgym.usuarios.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.smartgym.usuarios.entity.Asistencia;
import com.smartgym.usuarios.service.AsistenciaService;

@RestController
@RequestMapping("/api/asistencias")
public class AsistenciaController {

    private final AsistenciaService asistenciaService;

    public AsistenciaController(AsistenciaService asistenciaService) {
        this.asistenciaService = asistenciaService;
    }

    @PostMapping("/entrada/{perId}")
    public ResponseEntity<Asistencia> registrarEntrada(@PathVariable Long perId) {
        return ResponseEntity.ok(asistenciaService.registrarEntrada(perId));
    }

    @PostMapping("/salida/{perId}")
    public ResponseEntity<Asistencia> registrarSalida(@PathVariable Long perId) {
        return ResponseEntity.ok(asistenciaService.registrarSalida(perId));
    }

    @GetMapping("/persona/{perId}")
    public ResponseEntity<List<Asistencia>> listarPorPersona(@PathVariable Long perId) {
        return ResponseEntity.ok(asistenciaService.listarPorPersona(perId));
    }

    @GetMapping("/activas")
    public ResponseEntity<List<Asistencia>> listarActivas() {
        return ResponseEntity.ok(asistenciaService.listarActivas());
    }
}