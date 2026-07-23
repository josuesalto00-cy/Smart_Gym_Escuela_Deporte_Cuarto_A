package com.smartgym.usuarios.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.smartgym.usuarios.entity.Rol;
import com.smartgym.usuarios.entity.Usuario;
import com.smartgym.usuarios.entity.UsuarioRol;

@Repository
public interface UsuarioRolRepository extends JpaRepository<UsuarioRol, Long> {
@Query("""
SELECT ur.rol.nombre, COUNT(ur.usuario.id)
FROM UsuarioRol ur
GROUP BY ur.rol.nombre
""")
List<Object[]> contarUsuariosPorRol();
    boolean existsByUsuarioAndRol(Usuario usuario, Rol rol);
    List<UsuarioRol> findByUsuario(Usuario usuario);
}