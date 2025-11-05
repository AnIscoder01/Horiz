package com.example.Backcabinet.repo;
import com.example.Backcabinet.entities.Reservation;
import com.example.Backcabinet.entities.Users;
import com.example.Backcabinet.entities.enums.StatusRes;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface ReservationRepository extends JpaRepository<Reservation, Long> {


      @Query("SELECT r FROM Reservation r WHERE r.user = :user OR r.medecin = :user")
      List<Reservation> findByUserOrMedecin(@Param("user") Users user);
      @Query("SELECT r FROM Reservation r WHERE (r.user = :user OR r.medecin = :user) AND r.status = 'CONFIRMED'")
      List<Reservation> findConfirmedByUserOrMedecin(@Param("user") Users user);


      List<Reservation> findByMedecinAndDate(Users users, LocalDate dateSelected);
}
