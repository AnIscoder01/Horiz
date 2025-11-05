package com.example.Backcabinet.controllers;


import com.example.Backcabinet.entities.Reservation;
import com.example.Backcabinet.service.ReservationService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/user/reservations")
public class ReservationController {

    @Autowired
    private ReservationService reservationService;

    @GetMapping
    public ResponseEntity<List<Reservation>> getAllReservations() {
        List<Reservation> reservations = reservationService.getAllReservations();
        return new ResponseEntity<>(reservations, HttpStatus.OK);
    }
    @GetMapping("/byuser")
    public ResponseEntity<List<Reservation>> getAllReservations(@RequestParam("username") String username) {
        List<Reservation> reservations = reservationService.getListReservationByUsernameUser(username);
        return new ResponseEntity<>(reservations, HttpStatus.OK);
    }
    @GetMapping("/status")
    public ResponseEntity<List<Reservation>> getAllReservationsbystatus(@RequestParam("username") String username) {
        List<Reservation> reservations = reservationService.getListReservationByUsernameUserandstatus(username);
        return new ResponseEntity<>(reservations, HttpStatus.OK);
    }
    @PatchMapping("/{id}/status")
    public ResponseEntity<?> updateStatus(@PathVariable Long id, @RequestBody Map<String, String> body) {

        reservationService.updateStatus(id,body);

        return ResponseEntity.ok().build();
    }


    @GetMapping("/{id}")
    public ResponseEntity<Reservation> getReservationById(@PathVariable Long id) {
        Optional<Reservation> reservation = reservationService.getReservationById(id);
        return reservation.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND).build());
    }

    @PostMapping
    public ResponseEntity<Reservation> createReservation(
            @RequestParam Long idUser,
            @RequestParam Long idmedecin,
            @RequestBody Reservation reservationDetails) {

        Reservation newReservation = reservationService.createReservation(idUser, idmedecin, reservationDetails);

        if (newReservation != null) {
            return new ResponseEntity<>(newReservation, HttpStatus.CREATED);
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(null);
        }
    }
    @GetMapping("/available-times")
    public ResponseEntity<List<String>> getAvailableTimes(
            @RequestParam Long idmedecin,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate dateSelected) {

        List<String> availableTimes = reservationService.getAvailableTimes(idmedecin, dateSelected);
        return new ResponseEntity<>(availableTimes, HttpStatus.OK);
    }


    @PutMapping("/{id}")
    public ResponseEntity<Reservation> updateReservation(@PathVariable Long id, @RequestBody Reservation reservationDetails) {
        Reservation updatedReservation = reservationService.updateReservation(id, reservationDetails);
        return updatedReservation != null ? new ResponseEntity<>(updatedReservation, HttpStatus.OK)
                : ResponseEntity.status(HttpStatus.NOT_FOUND).build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteReservation(@PathVariable Long id) {
        return reservationService.deleteReservation(id) ? ResponseEntity.noContent().build()
                : ResponseEntity.status(HttpStatus.NOT_FOUND).build();
    }
}
