package com.example.Backcabinet.entities;

import jakarta.persistence.*;
import org.springframework.security.core.userdetails.User;

import java.time.LocalDate;

@Entity
public class Consultation {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String maladie;
    private String ordonnance;
    private Long repos;
    private String certification;
    @ManyToOne
    private Users users;
    @ManyToOne
    private Users medecins;
    @Column(name = "date_consultation")
    private LocalDate dateConsultation;

    public LocalDate getDateConsultation() {
        return dateConsultation;
    }

    @PrePersist
    protected void onCreate() {
        this.dateConsultation = LocalDate.now();
    }

    public Long getId() {
        return id;
    }

    public Consultation setId(Long id) {
        this.id = id;
        return this;
    }

    public Long getRepos() {
        return repos;
    }

    public Consultation setRepos(Long repos) {
        this.repos = repos;
        return this;
    }

    public String getMaladie() {
        return maladie;
    }

    public Consultation setMaladie(String maladie) {
        this.maladie = maladie;
        return this;
    }

    public String getOrdonnance() {
        return ordonnance;
    }

    public Consultation setOrdonnance(String ordonnance) {
        this.ordonnance = ordonnance;
        return this;
    }

    public String getCertification() {
        return certification;
    }

    public Consultation setCertification(String certification) {
        this.certification = certification;
        return this;
    }

    public Users getUsers() {
        return users;
    }

    public Consultation setUsers(Users users) {
        this.users = users;
        return this;
    }

    public Users getMedecins() {
        return medecins;
    }

    public Consultation setMedecins(Users medecins) {
        this.medecins = medecins;
        return this;
    }
}

