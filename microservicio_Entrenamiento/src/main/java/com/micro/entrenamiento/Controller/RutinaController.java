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

import com.micro.entrenamiento.Model.Rutina;
import com.micro.entrenamiento.Service.RutinaService;

@RestController
@RequestMapping("/api/entrenamiento/rutina")
//@CrossOrigin(origins = "http://localhost:3006")
public class RutinaController {

    @Autowired
    private RutinaService _rutinaService;

    @GetMapping("/lista")
    public List<Rutina> listar() {
        return _rutinaService.listar();
    }

    @GetMapping("/buscar/{rutId}")
    public ResponseEntity<Rutina> buscarPorId(@PathVariable Long rutId) {
        Rutina rutina = _rutinaService.buscarPorId(rutId);
        if (rutina != null) {
            return ResponseEntity.ok(rutina);
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping("/plan/{planId}")
    public List<Rutina> listarPorPlan(@PathVariable Long planId) {
        return _rutinaService.listarPorPlan(planId);
    }

    @PostMapping("/crear")
    public Rutina crear(@RequestBody Rutina pRutina) {
        return _rutinaService.crear(pRutina);
    }

    @PutMapping("/actualizar")
    public Rutina actualizar(@RequestBody Rutina pRutina) {
        return _rutinaService.actualizar(pRutina);
    }

    @DeleteMapping("/eliminar/{id}")
    public void eliminar(@PathVariable Long id) {
        _rutinaService.eliminar(id);
    }
}
