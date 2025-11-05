package com.example.Backcabinet.entities;

import com.example.Backcabinet.entities.enums.StatusRes;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;
import java.time.LocalTime;

@Entity
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class Reservation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private LocalDate date;

    @Column(nullable = false)
    private LocalTime time;
    private String symptomes;



    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private StatusRes status = StatusRes.PENDING;

    @ManyToOne
    @JoinColumn(name = "patient_id", nullable = false)
    private Users user;

    @ManyToOne
    @JoinColumn(name = "medecin_id", nullable = true)
    private Users medecin;

    public Long getId() {
        return id;
    }

    public Reservation setId(Long id) {
        this.id = id;
        return this;
    }

    public LocalDate getDate() {
        return date;
    }

    public Reservation setDate(LocalDate date) {
        this.date = date;
        return this;
    }

    public LocalTime getTime() {
        return time;
    }

    public Reservation setTime(LocalTime time) {
        this.time = time;
        return this;
    }

    public String getSymptomes() {
        return symptomes;
    }

    public Reservation setSymptomes(String symptomes) {
        this.symptomes = symptomes;
        return this;
    }

    public StatusRes getStatus() {
        return status;
    }

    public Reservation setStatus(StatusRes status) {
        this.status = status;
        return this;
    }

    public Users getUser() {
        return user;
    }

    public Reservation setUser(Users user) {
        this.user = user;
        return this;
    }

    public Users getMedecin() {
        return medecin;
    }

    public Reservation setMedecin(Users medecin) {
        this.medecin = medecin;
        return this;
    }
}
