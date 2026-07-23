package com.micro.nutricion.Controller;

import com.micro.nutricion.Model.Comida;
import com.micro.nutricion.Service.ComidaService;
import java.util.List;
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
@RequestMapping("/api/nutricion/comidas")
@CrossOrigin(origins = "http://localhost:3000")
public class ComidaController {

    @Autowired
    private ComidaService _comidaService;

    @GetMapping("/lista")
    public List<Comida> listar() {
        return _comidaService.listar();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Comida> obtenerPorId(@PathVariable Long id) {
        return _comidaService.obtenerPorId(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/crear")
    public Comida crear(@RequestBody Comida comida) {
        return _comidaService.crear(comida);
    }

    @PutMapping("/actualizar")
    public Comida actualizar(@RequestBody Comida comida) {
        return _comidaService.actualizar(comida);
    }

    @PutMapping("/eliminar")
    public ResponseEntity<Void> eliminar(@RequestBody Comida comida) {
        _comidaService.eliminar(comida);
        return ResponseEntity.noContent().build();
    }
}