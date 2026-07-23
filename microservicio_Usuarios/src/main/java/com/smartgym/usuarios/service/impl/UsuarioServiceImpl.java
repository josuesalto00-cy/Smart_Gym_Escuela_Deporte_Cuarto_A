package com.smartgym.usuarios.service.impl;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.smartgym.usuarios.dto.LoginRequestDTO;
import com.smartgym.usuarios.dto.LoginResponseDTO;
import com.smartgym.usuarios.dto.TokenValidationResponseDTO;
import com.smartgym.usuarios.dto.UsuarioPerfilUpdateDTO;
import com.smartgym.usuarios.dto.UsuarioRegistroDTO;
import com.smartgym.usuarios.dto.UsuarioResponseDTO;
import com.smartgym.usuarios.entity.Rol;
import com.smartgym.usuarios.entity.Usuario;
import com.smartgym.usuarios.entity.UsuarioRol;
import com.smartgym.usuarios.exception.CorreoYaExisteException;
import com.smartgym.usuarios.exception.NicknameYaExisteException;
import com.smartgym.usuarios.repository.RolRepository;
import com.smartgym.usuarios.repository.UsuarioRepository;
import com.smartgym.usuarios.repository.UsuarioRolRepository;
import com.smartgym.usuarios.security.JwtService;
import com.smartgym.usuarios.service.UsuarioService;

@Service
public class UsuarioServiceImpl implements UsuarioService {

    private final UsuarioRepository usuarioRepository;
    private final RolRepository rolRepository;
    private final UsuarioRolRepository usuarioRolRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public UsuarioServiceImpl(
            UsuarioRepository usuarioRepository,
            RolRepository rolRepository,
            UsuarioRolRepository usuarioRolRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService) {

        this.usuarioRepository = usuarioRepository;
        this.rolRepository = rolRepository;
        this.usuarioRolRepository = usuarioRolRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    @Override
    public UsuarioResponseDTO registrarUsuario(UsuarioRegistroDTO dto) {

        if (usuarioRepository.existsByCorreo(dto.getCorreo())) {
            throw new CorreoYaExisteException("El correo ya está registrado.");
        }

        if (usuarioRepository.existsByNickName(dto.getNickName())) {
    throw new NicknameYaExisteException(
            "El nickname ya está registrado."
    );
}

        Rol rol = rolRepository.findById(dto.getRolId())
                .orElseThrow(() -> new RuntimeException("El rol no existe."));

        Usuario usuario = Usuario.builder()
                .correo(dto.getCorreo())
                .nickName(dto.getNickName())
                .contrasena(passwordEncoder.encode(dto.getContrasena()))
                .estado(true)
                .imagen(dto.getImagen())
                .intentosFallidos(0)
                .fechaCreacion(LocalDateTime.now())
                .fechaActualizacion(LocalDateTime.now())
                .build();

        usuario = usuarioRepository.save(usuario);

        UsuarioRol usuarioRol = UsuarioRol.builder()
                .usuario(usuario)
                .rol(rol)
                .build();

        usuarioRolRepository.save(usuarioRol);

        return construirRespuesta(
                usuario,
                "Usuario registrado correctamente."
        );
    }

    @Override
    public TokenValidationResponseDTO validarToken(String correoAutenticado) {

        Usuario usuario = usuarioRepository.findByCorreo(correoAutenticado)
                .orElseThrow(() ->
                        new RuntimeException("Usuario no encontrado.")
                );

        List<String> roles = usuarioRolRepository.findByUsuario(usuario)
                .stream()
                .map(usuarioRol ->
                        usuarioRol.getRol().getNombre())
                .toList();

        return TokenValidationResponseDTO.builder()
                .valido(true)
                .id(usuario.getId())
                .correo(usuario.getCorreo())
                .nickName(usuario.getNickName())
                .imagen(usuario.getImagen())
                .estado(usuario.getEstado())
                .roles(roles)
                .mensaje("Token válido.")
                .build();
    }

    @Override
    public LoginResponseDTO login(LoginRequestDTO dto) {

        Usuario usuario = usuarioRepository.findByCorreo(dto.getCorreo())
                .orElseThrow(() ->
                        new RuntimeException("Usuario no encontrado.")
                );

        if (!Boolean.TRUE.equals(usuario.getEstado())) {
            throw new RuntimeException("El usuario está inactivo.");
        }

        boolean contrasenaCorrecta = passwordEncoder.matches(
                dto.getContrasena(),
                usuario.getContrasena()
        );

        if (!contrasenaCorrecta) {
            throw new RuntimeException("Contraseña incorrecta.");
        }

        List<String> roles = usuarioRolRepository.findByUsuario(usuario)
                .stream()
                .map(usuarioRol ->
                        usuarioRol.getRol().getNombre())
                .toList();

        String token = jwtService.generarToken(
                usuario.getId(),
                usuario.getCorreo(),
                roles
        );

        return LoginResponseDTO.builder()
                .id(usuario.getId())
                .correo(usuario.getCorreo())
                .roles(roles)
                .token(token)
                .tipoToken("Bearer")
                .mensaje("Login correcto.")
                .build();
    }
        @Override
    public UsuarioResponseDTO buscarPorId(Long id) {

        Usuario usuario = usuarioRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Usuario no encontrado.")
                );

        return construirRespuesta(
                usuario,
                "Usuario encontrado."
        );
    }

    @Override
    public List<UsuarioResponseDTO> listarUsuarios() {

        return usuarioRepository.findAll()
                .stream()
                .map(usuario ->
                        construirRespuesta(
                                usuario,
                                "Usuario listado."
                        )
                )
                .toList();
    }

    @Override
    public UsuarioResponseDTO actualizarUsuario(
            Long id,
            UsuarioRegistroDTO dto) {

        Usuario usuario = usuarioRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Usuario no encontrado.")
                );

        if (!usuario.getCorreo().equals(dto.getCorreo())
                && usuarioRepository.existsByCorreo(dto.getCorreo())) {

            throw new CorreoYaExisteException(
                    "El correo ya está registrado."
            );
        }

       if (!usuario.getNickName().equals(dto.getNickName())
        && usuarioRepository.existsByNickName(dto.getNickName())) {

    throw new NicknameYaExisteException(
            "El nickname ya está registrado."
    );
}

        usuario.setCorreo(dto.getCorreo());
        usuario.setNickName(dto.getNickName());
        usuario.setImagen(dto.getImagen());
        usuario.setEstado(true);
        usuario.setFechaActualizacion(LocalDateTime.now());

        if (dto.getContrasena() != null
                && !dto.getContrasena().isBlank()) {

            usuario.setContrasena(
                    passwordEncoder.encode(dto.getContrasena())
            );
        }

        usuario = usuarioRepository.save(usuario);

        return construirRespuesta(
                usuario,
                "Usuario actualizado correctamente."
        );
    }

    @Override
    public UsuarioResponseDTO actualizarPerfilPropio(
            String correoAutenticado,
            UsuarioPerfilUpdateDTO dto) {

        Usuario usuario = usuarioRepository
                .findByCorreo(correoAutenticado)
                .orElseThrow(() ->
                        new RuntimeException("Usuario no encontrado.")
                );

        if (!usuario.getCorreo().equals(dto.getCorreo())
                && usuarioRepository.existsByCorreo(dto.getCorreo())) {

            throw new CorreoYaExisteException(
                    "El correo ya está registrado."
            );
        }

        if (!usuario.getNickName().equals(dto.getNickName())
        && usuarioRepository.existsByNickName(dto.getNickName())) {

    throw new NicknameYaExisteException(
            "El nickname ya está registrado."
    );
}
        usuario.setCorreo(dto.getCorreo());
        usuario.setNickName(dto.getNickName());
        usuario.setImagen(dto.getImagen());
        usuario.setFechaActualizacion(LocalDateTime.now());

        if (dto.getContrasena() != null
                && !dto.getContrasena().isBlank()) {

            usuario.setContrasena(
                    passwordEncoder.encode(dto.getContrasena())
            );
        }

        usuario = usuarioRepository.save(usuario);

        return construirRespuesta(
                usuario,
                "Perfil actualizado correctamente."
        );
    }

    @Override
    public void eliminarUsuario(Long id) {

        Usuario usuario = usuarioRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Usuario no encontrado.")
                );

        if (!Boolean.TRUE.equals(usuario.getEstado())) {
            throw new RuntimeException(
                    "El usuario ya está inactivo."
            );
        }

        usuario.setEstado(false);
        usuario.setFechaActualizacion(LocalDateTime.now());

        usuarioRepository.save(usuario);
    }

    @Override
    public Map<String, Long> contarUsuariosPorRol() {

        Map<String, Long> conteo = new HashMap<>();

        usuarioRolRepository.contarUsuariosPorRol()
                .forEach(resultado -> {

                    String rol = (String) resultado[0];
                    Long total = (Long) resultado[1];

                    conteo.put(rol, total);
                });

        return conteo;
    }

    private UsuarioResponseDTO construirRespuesta(
            Usuario usuario,
            String mensaje) {

        return UsuarioResponseDTO.builder()
                .id(usuario.getId())
                .correo(usuario.getCorreo())
                .nickName(usuario.getNickName())
                .imagen(usuario.getImagen())
                .estado(usuario.getEstado())
                .intentosFallidos(usuario.getIntentosFallidos())
                .fechaCreacion(usuario.getFechaCreacion())
                .fechaActualizacion(usuario.getFechaActualizacion())
                .mensaje(mensaje)
                .build();
    }
}