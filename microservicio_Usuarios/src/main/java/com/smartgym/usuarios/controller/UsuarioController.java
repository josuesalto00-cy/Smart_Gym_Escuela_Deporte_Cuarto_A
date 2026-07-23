package com.smartgym.usuarios.controller;

import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.smartgym.usuarios.dto.LoginRequestDTO;
import com.smartgym.usuarios.dto.LoginResponseDTO;
import com.smartgym.usuarios.dto.TokenValidationResponseDTO;
import com.smartgym.usuarios.dto.UsuarioPerfilUpdateDTO;
import com.smartgym.usuarios.dto.UsuarioRegistroDTO;
import com.smartgym.usuarios.dto.UsuarioResponseDTO;
import com.smartgym.usuarios.service.UsuarioService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/usuarios")
public class UsuarioController {

    private final UsuarioService usuarioService;

    public UsuarioController(UsuarioService usuarioService) {
        this.usuarioService = usuarioService;
    }

  @PostMapping("/registrar")
public ResponseEntity<UsuarioResponseDTO> registrarUsuario(@Valid @RequestBody UsuarioRegistroDTO dto) {
    UsuarioResponseDTO respuesta = usuarioService.registrarUsuario(dto);
    return ResponseEntity.ok(respuesta);
}
@PutMapping("/{id}")
public ResponseEntity<UsuarioResponseDTO> actualizarUsuario(
        @PathVariable Long id,
        @Valid @RequestBody UsuarioRegistroDTO dto) {

    UsuarioResponseDTO respuesta = usuarioService.actualizarUsuario(id, dto);
    return ResponseEntity.ok(respuesta);
}
@PutMapping("/perfil")
public ResponseEntity<UsuarioResponseDTO> actualizarMiPerfil(
        Authentication authentication,
        @Valid @RequestBody UsuarioPerfilUpdateDTO dto) {

    String correo = authentication.getName();

    UsuarioResponseDTO respuesta =
            usuarioService.actualizarPerfilPropio(correo, dto);

    return ResponseEntity.ok(respuesta);
}
@DeleteMapping("/{id}")
public ResponseEntity<UsuarioResponseDTO> eliminarUsuario(@PathVariable Long id) {

    usuarioService.eliminarUsuario(id);

    UsuarioResponseDTO respuesta = UsuarioResponseDTO.builder()
            .id(id)
            .estado(false)
            .mensaje("Usuario desactivado correctamente.")
            .build();

    return ResponseEntity.ok(respuesta);
}
@PostMapping("/login")
public ResponseEntity<LoginResponseDTO> login(@Valid @RequestBody LoginRequestDTO dto) {
    LoginResponseDTO respuesta = usuarioService.login(dto);
    return ResponseEntity.ok(respuesta);
}
@GetMapping("/{id}")
public ResponseEntity<UsuarioResponseDTO> buscarPorId(@PathVariable Long id) {
    UsuarioResponseDTO respuesta = usuarioService.buscarPorId(id);
    return ResponseEntity.ok(respuesta);
}
@GetMapping
public ResponseEntity<List<UsuarioResponseDTO>> listarUsuarios() {
    List<UsuarioResponseDTO> respuesta = usuarioService.listarUsuarios();
    return ResponseEntity.ok(respuesta);
}
@GetMapping("/conteo-por-rol")
public ResponseEntity<Map<String, Long>> contarUsuariosPorRol() {
    Map<String, Long> respuesta = usuarioService.contarUsuariosPorRol();
    return ResponseEntity.ok(respuesta);
}
@GetMapping("/validar-token")
public ResponseEntity<TokenValidationResponseDTO> validarToken(
        Authentication authentication) {

    TokenValidationResponseDTO respuesta =
            usuarioService.validarToken(authentication.getName());

    return ResponseEntity.ok(respuesta);
}
}