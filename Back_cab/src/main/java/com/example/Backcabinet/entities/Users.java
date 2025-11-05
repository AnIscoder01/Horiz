package com.example.Backcabinet.entities;


import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.HashSet;
import java.util.List;
import java.util.Random;
import java.util.Set;

@Entity
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class Users {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String email;
    private String username;
    private String password;

    private Boolean mchronique;
    private int age;
    private String nom;
    @Column(unique = true)
    private String identifiant;
    private String prenom;

    private int phone;
    private String imageurl;
    private String cnrps;



    @OneToMany(mappedBy = "user", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonIgnore
    private List<Reservation> reservations;
    @OneToMany(mappedBy = "users", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonIgnore
    private List<Consultation> consultations;
    @OneToMany(mappedBy = "medecins", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonIgnore
    private List<Consultation> consultationsmedecins;
    @OneToMany(mappedBy = "medecin", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonIgnore
    private List<Reservation> reservationsmedecin;
    @ManyToMany(fetch = FetchType.EAGER)
    @JoinTable(
            name = "user_roles",
            joinColumns = @JoinColumn(name = "user_id"),
            inverseJoinColumns = @JoinColumn(name = "role_id")
    )
    private Set<Role> roles = new HashSet<>();
    public String getIdentifiant() {
        return identifiant;
    }

    public Boolean getMchronique() {
        return mchronique;
    }

    public Users setMchronique(Boolean mchronique) {
        this.mchronique = mchronique;
        return this;
    }

    public Users setIdentifiant(String identifiant) {
        this.identifiant = identifiant;
        return this;
    }


    public Long getId() {
        return id;
    }

    public Users setId(Long id) {
        this.id = id;
        return this;
    }

    public String getEmail() {
        return email;
    }

    public Users setEmail(String email) {
        this.email = email;
        return this;
    }

    public String getUsername() {
        return username;
    }

    public Users setUsername(String username) {
        this.username = username;
        return this;
    }

    public String getPassword() {
        return password;
    }

    public Users setPassword(String password) {
        this.password = password;
        return this;
    }



    public int getAge() {
        return age;
    }

    public Users setAge(int age) {
        this.age = age;
        return this;
    }

    public String getNom() {
        return nom;
    }

    public Users setNom(String nom) {
        this.nom = nom;
        return this;
    }

    public String getPrenom() {
        return prenom;
    }

    public Users setPrenom(String prenom) {
        this.prenom = prenom;
        return this;
    }



    public int getPhone() {
        return phone;
    }

    public Users setPhone(int phone) {
        this.phone = phone;
        return this;
    }



    public List<Reservation> getReservations() {
        return reservations;
    }

    public Users setReservations(List<Reservation> reservations) {
        this.reservations = reservations;
        return this;
    }

    public List<Reservation> getReservationsmedecin() {
        return reservationsmedecin;
    }

    public Users setReservationsmedecin(List<Reservation> reservationsmedecin) {
        this.reservationsmedecin = reservationsmedecin;
        return this;
    }

    public Set<Role> getRoles() {
        return roles;
    }

    public Users setRoles(Set<Role> roles) {
        this.roles = roles;
        return this;
    }


    public String getImageurl() {
        return imageurl;
    }

    public Users setImageurl(String imageurl) {
        this.imageurl = imageurl;
        return this;
    }

    public String getCnrps() {
        return cnrps;
    }

    public Users setCnrps(String cnrps) {
        this.cnrps = cnrps;
        return this;
    }

    public List<Consultation> getConsultations() {
        return consultations;
    }

    public Users setConsultations(List<Consultation> consultations) {
        this.consultations = consultations;
        return this;
    }
}
