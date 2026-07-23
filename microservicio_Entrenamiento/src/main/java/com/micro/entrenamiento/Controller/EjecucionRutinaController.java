package com.micro.entrenamiento.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.micro.entrenamiento.Model.EjecucionRutina;
import com.micro.entrenamiento.Service.EjecucionRutinaService;

@RestController
@RequestMapping("/api/entrenamiento/ejecucion-rutina")
//@CrossOrigin(origins = "http://localhost:3006")
public class EjecucionRutinaController {

    @Autowired
    private EjecucionRutinaService _ejecucionRutinaService;

    @GetMapping("/lista")
    public List<EjecucionRutina> listar() {
        return _ejecucionRutinaService.listar();
    }

    @GetMapping("/persona/{perId}")
    public List<EjecucionRutina> listarPorPersona(@PathVariable Long perId) {
        return _ejecucionRutinaService.listarPorPersona(perId);
    }

    @GetMapping("/rutina-ejercicio/{rutEjeId}")
    public ResponseEntity<EjecucionRutina> buscarPorRutEjeId(@PathVariable Long rutEjeId) {
        EjecucionRutina ejecucion = _ejecucionRutinaService.buscarPorRutEjeId(rutEjeId);
        if (ejecucion != null) {
            return ResponseEntity.ok(ejecucion);
        }
        return ResponseEntity.notFound().build();
    }

    @PostMapping("/registrar")
    public EjecucionRutina registrar(@RequestBody EjecucionRutina pEjecucion) {
        return _ejecucionRutinaService.registrar(pEjecucion);
    }

    @DeleteMapping("/eliminar/{id}")
    public void eliminar(@PathVariable Long id) {
        _ejecucionRutinaService.eliminar(id);
    }
}
