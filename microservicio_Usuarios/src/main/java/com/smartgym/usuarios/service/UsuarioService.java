package com.smartgym.usuarios.service;

import java.util.List;
import java.util.Map;

import com.smartgym.usuarios.dto.LoginRequestDTO;
import com.smartgym.usuarios.dto.LoginResponseDTO;
import com.smartgym.usuarios.dto.TokenValidationResponseDTO;
import com.smartgym.usuarios.dto.UsuarioPerfilUpdateDTO;
import com.smartgym.usuarios.dto.UsuarioRegistroDTO;
import com.smartgym.usuarios.dto.UsuarioResponseDTO;

public interface UsuarioService {

    UsuarioResponseDTO registrarUsuario(UsuarioRegistroDTO dto);

    LoginResponseDTO login(LoginRequestDTO dto);

    UsuarioResponseDTO buscarPorId(Long id);

    List<UsuarioResponseDTO> listarUsuarios();

    UsuarioResponseDTO actualizarUsuario(
            Long id,
            UsuarioRegistroDTO dto
    );

    UsuarioResponseDTO actualizarPerfilPropio(
            String correoAutenticado,
            UsuarioPerfilUpdateDTO dto
    );
       TokenValidationResponseDTO validarToken(String correoAutenticado);
    void eliminarUsuario(Long id);

    Map<String, Long> contarUsuariosPorRol();
}