package com.example.Backcabinet.repo;

import com.example.Backcabinet.entities.Consultation;
import com.example.Backcabinet.entities.Users;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ConsultationRepository extends JpaRepository<Consultation, Long> {
    Page<Consultation> findAllByUsers(Users users, Pageable pageable);
    Page<Consultation> findAllByMedecins(Users users, Pageable pageable);

}
