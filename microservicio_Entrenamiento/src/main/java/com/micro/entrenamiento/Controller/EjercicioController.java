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

import com.micro.entrenamiento.Model.Ejercicio;
import com.micro.entrenamiento.Service.EjercicioService;

@RestController
@RequestMapping("/api/entrenamiento/ejercicio")
//@CrossOrigin(origins = "http://localhost:3006")
public class EjercicioController {

    @Autowired
    private EjercicioService _ejercicioService;

    @GetMapping("/lista")
    public List<Ejercicio> listar() {
        return _ejercicioService.listar();
    }

    @GetMapping("/buscar/{ejeId}")
    public ResponseEntity<Ejercicio> buscarPorId(@PathVariable Long ejeId) {
        Optional<Ejercicio> ejercicio = _ejercicioService.buscarPorId(ejeId);
        return ejercicio.map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/crear")
    public Ejercicio crear(@RequestBody Ejercicio pEjercicio) {
        return _ejercicioService.crear(pEjercicio);
    }

    @PutMapping("/actualizar")
    public Ejercicio actualizar(@RequestBody Ejercicio pEjercicio) {
        return _ejercicioService.actualizar(pEjercicio);
    }

    @DeleteMapping("/eliminar/{id}")
    public void eliminar(@PathVariable Long id) {
        _ejercicioService.eliminar(id);
    }
}