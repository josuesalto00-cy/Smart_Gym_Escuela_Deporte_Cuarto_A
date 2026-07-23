package com.micro.nutricion.DAO;

import com.micro.nutricion.Model.Comida;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ComidaDAO extends JpaRepository<Comida, Long> {

    Optional<Comida> findByNombre(String nombre);

    boolean existsByNombre(String nombre);
}
