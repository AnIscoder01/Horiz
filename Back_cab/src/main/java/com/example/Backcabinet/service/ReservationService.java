package com.example.Backcabinet.service;



import com.example.Backcabinet.entities.Reservation;
import com.example.Backcabinet.entities.Users;
import com.example.Backcabinet.entities.enums.StatusRes;
import com.example.Backcabinet.repo.ReservationRepository;
import com.example.Backcabinet.repo.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalTime;
import java.time.format.DateTimeFormatter;
import java.util.*;

@Service
public class ReservationService {

    @Autowired
    private ReservationRepository reservationRepository;

    @Autowired
    private UserRepository userRepository;



    public List<Reservation> getAllReservations() {
        return reservationRepository.findAll();
    }

    public Optional<Reservation> getReservationById(Long id) {
        return reservationRepository.findById(id);
    }



    public Reservation createReservation(Long idUser, Long idmedecin, Reservation reservationDetails) {
        Optional<Users> user = userRepository.findById(idUser);
       Optional<Users> medecin = userRepository.findById(idmedecin);

        if (user.isPresent() && medecin.isPresent() ) {
            Reservation reservation = new Reservation();
            reservation.setDate(reservationDetails.getDate());
            reservation.setTime(reservationDetails.getTime());
            reservation.setStatus(StatusRes.PENDING);
            reservation.setSymptomes(reservationDetails.getSymptomes());
            reservation.setUser(user.get());
            reservation.setMedecin(medecin.get());

            return reservationRepository.save(reservation);
        } else {
            return null;
        }
    }

    public List<String> getAvailableTimes(Long idmedecin, LocalDate dateSelected) {
        List<String> availableTimes = new ArrayList<>();
        Users users = userRepository.findById(idmedecin).orElse(null);

        if (users == null) {
            throw new IllegalArgumentException("Médecin non trouvé");
        }

        List<Reservation> reservations = reservationRepository.findByMedecinAndDate(users, dateSelected);

        LocalTime startTime = LocalTime.of(8, 0);
        LocalTime endTime = LocalTime.of(17, 0);
        DateTimeFormatter timeFormatter = DateTimeFormatter.ofPattern("HH:mm");
        List<String> reservedTimes = new ArrayList<>();
        for (Reservation reservation : reservations) {
            LocalTime reservedTime = reservation.getTime();
            reservedTimes.add(String.valueOf(reservedTime));
        }

        for (LocalTime currentTime = startTime; !currentTime.isAfter(endTime); currentTime = currentTime.plusMinutes(30)) {
            String timeSlot = currentTime.format(timeFormatter);

            if (!reservedTimes.contains(timeSlot)) {
                availableTimes.add(timeSlot);
            }
        }
        return availableTimes;
    }



    public Reservation updateReservation(Long id, Reservation reservationDetails) {
        Optional<Reservation> optionalReservation = reservationRepository.findById(id);
        if (optionalReservation.isPresent()) {
            Reservation reservation = optionalReservation.get();
            reservation.setDate(reservationDetails.getDate());
            reservation.setTime(reservationDetails.getTime());
            reservation.setStatus(reservationDetails.getStatus());
            reservation.setSymptomes(reservationDetails.getSymptomes());
            return reservationRepository.save(reservation);
        }
        return null;
    }

    public boolean deleteReservation(Long id) {
        if (reservationRepository.existsById(id)) {
            reservationRepository.deleteById(id);
            return true;
        }
        return false;
    }
    public List<Reservation> getListReservationByUsernameUser(String username) {
        Optional<Users> userOpt = userRepository.findByUsername(username);
        if (userOpt.isPresent()) {
            return reservationRepository.findByUserOrMedecin(userOpt.get());
        }
        return Collections.emptyList();
    }
    public List<Reservation> getListReservationByUsernameUserandstatus(String username) {
        Optional<Users> userOpt = userRepository.findByUsername(username);
        if (userOpt.isPresent()) {
            return reservationRepository.findConfirmedByUserOrMedecin(userOpt.get());
        }
        return Collections.emptyList();
    }
    public ResponseEntity<?> updateStatus(Long id, Map<String, String> body) {
        String newStatus = body.get("status");
        Reservation r = reservationRepository.findById(id).orElseThrow();
        r.setStatus(StatusRes.valueOf(newStatus));
        reservationRepository.save(r);
        return ResponseEntity.ok().build();
    }

}
