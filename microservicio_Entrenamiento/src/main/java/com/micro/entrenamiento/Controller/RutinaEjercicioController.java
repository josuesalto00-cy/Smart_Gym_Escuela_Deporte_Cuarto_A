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

import com.micro.entrenamiento.Model.RutinaEjercicio;
import com.micro.entrenamiento.Service.RutinaEjercicioService;

@RestController
@RequestMapping("/api/entrenamiento/rutina-ejercicio")
//@CrossOrigin(origins = "http://localhost:3006")
public class RutinaEjercicioController {

    @Autowired
    private RutinaEjercicioService _rutinaEjercicioService;

    @GetMapping("/lista")
    public List<RutinaEjercicio> listar() {
        return _rutinaEjercicioService.listar();
    }

    @GetMapping("/buscar/{rutEjeId}")
    public ResponseEntity<RutinaEjercicio> buscarPorId(@PathVariable Long rutEjeId) {
        RutinaEjercicio rutinaEjercicio = _rutinaEjercicioService.buscarPorId(rutEjeId);
        if (rutinaEjercicio != null) {
            return ResponseEntity.ok(rutinaEjercicio);
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping("/rutina/{rutinaId}")
    public List<RutinaEjercicio> listarPorRutina(@PathVariable Long rutinaId) {
        return _rutinaEjercicioService.listarPorRutina(rutinaId);
    }

    @PostMapping("/crear")
    public RutinaEjercicio crear(@RequestBody RutinaEjercicio pRutinaEjercicio) {
        return _rutinaEjercicioService.crear(pRutinaEjercicio);
    }

    @PutMapping("/actualizar")
    public RutinaEjercicio actualizar(@RequestBody RutinaEjercicio pRutinaEjercicio) {
        return _rutinaEjercicioService.actualizar(pRutinaEjercicio);
    }

    @DeleteMapping("/eliminar/{id}")
    public void eliminar(@PathVariable Long id) {
        _rutinaEjercicioService.eliminar(id);
    }

    @DeleteMapping("/eliminar-rutina/{rutinaId}")
    public void eliminarPorRutina(@PathVariable Long rutinaId) {
        _rutinaEjercicioService.eliminarPorRutina(rutinaId);
    }
}
