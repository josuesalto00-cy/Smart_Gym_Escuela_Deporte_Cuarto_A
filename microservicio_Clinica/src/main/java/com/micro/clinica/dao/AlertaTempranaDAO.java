package com.micro.clinica.dao;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.micro.clinica.model.AlertaTemprana;

@Repository
public interface AlertaTempranaDAO extends JpaRepository<AlertaTemprana, Long> {

    List<AlertaTemprana> findByExpId(Long expId);

}
