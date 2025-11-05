package com.example.Backcabinet.dtos;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class RegisterRequest {
    private String username;
    private String identifiant;
    private String password;
    private String cnrps;
    private String role;
    private String nom;
    private String prenom;
    private int phone;
    private int age;

    private String email;
    private Boolean mchronique;
    public Boolean getMchronique() {
        return mchronique;
    }

    public RegisterRequest setMchronique(Boolean mchronique) {
        this.mchronique = mchronique;
        return this;
    }
    public String getUsername() {
        return username;
    }

    public String getIdentifiant() {
        return identifiant;
    }

    public RegisterRequest setIdentifiant(String identifiant) {
        this.identifiant = identifiant;
        return this;
    }

    public RegisterRequest setUsername(String username) {
        this.username = username;
        return this;
    }

    public String getPassword() {
        return password;
    }

    public RegisterRequest setPassword(String password) {
        this.password = password;
        return this;
    }

    public String getRole() {
        return role;
    }

    public RegisterRequest setRole(String role) {
        this.role = role;
        return this;
    }

    public String getNom() {
        return nom;
    }

    public RegisterRequest setNom(String nom) {
        this.nom = nom;
        return this;
    }

    public String getPrenom() {
        return prenom;
    }

    public RegisterRequest setPrenom(String prenom) {
        this.prenom = prenom;
        return this;
    }

    public int getPhone() {
        return phone;
    }

    public RegisterRequest setPhone(int phone) {
        this.phone = phone;
        return this;
    }

    public int getAge() {
        return age;
    }

    public RegisterRequest setAge(int age) {
        this.age = age;
        return this;
    }



    public String getEmail() {
        return email;
    }

    public RegisterRequest setEmail(String email) {
        this.email = email;
        return this;
    }

    public String getCnrps() {
        return cnrps;
    }

    public RegisterRequest setCnrps(String cnrps) {
        this.cnrps = cnrps;
        return this;
    }
}
