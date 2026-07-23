package com.micro.nutricion.DAO;

import com.micro.nutricion.Model.Hidratacion;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface HidratacionDAO extends JpaRepository<Hidratacion, Long> {

    Optional<Hidratacion> findByPersonaIdAndFecha(Long personaId, LocalDate fecha);

    List<Hidratacion> findByPersonaIdOrderByFechaDesc(Long personaId);

    boolean existsByPersonaIdAndFecha(Long personaId, LocalDate fecha);
}
