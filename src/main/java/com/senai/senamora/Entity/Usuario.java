package com.senai.senamora.Entity;

import jakarta.persistence.*;

import java.time.LocalDate;

@Entity
@Table(name = "Usuarios")
public class Usuario {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;

    private String nome;
    private String profissao;
    @Enumerated(EnumType.STRING)
    private Genero genero;
    private boolean verificado;
    private String biografia;
    private String numero;
    private String foto;
    private String email;
    private LocalDate dt_nasc;

    public Usuario() {
    }

    public Usuario(String nome, String profissao, Genero genero, boolean verificado, String biografia, String numero, String foto, String email, LocalDate dt_nasc) {
        this.nome = nome;
        this.profissao = profissao;
        this.genero = genero;
        this.verificado = verificado;
        this.biografia = biografia;
        this.numero = numero;
        this.foto = foto;
        this.email = email;
        this.dt_nasc = dt_nasc;
    }

    public Usuario(long id, String nome, String profissao, Genero genero, boolean verificado, String biografia, String numero, String foto, String email, LocalDate dt_nasc) {
        this.id = id;
        this.nome = nome;
        this.profissao = profissao;
        this.genero = genero;
        this.verificado = verificado;
        this.biografia = biografia;
        this.numero = numero;
        this.foto = foto;
        this.email = email;
        this.dt_nasc = dt_nasc;
    }

    public long getId() {
        return id;
    }

    public void setId(long id) {
        this.id = id;
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public String getProfissao() {
        return profissao;
    }

    public void setProfissao(String profissao) {
        this.profissao = profissao;
    }

    public Genero getGenero() {
        return genero;
    }

    public void setGenero(Genero genero) {
        this.genero = genero;
    }

    public boolean isVerificado() {
        return verificado;
    }

    public void setVerificado(boolean verificado) {
        this.verificado = verificado;
    }

    public String getBiografia() {
        return biografia;
    }

    public void setBiografia(String biografia) {
        this.biografia = biografia;
    }

    public String getNumero() {
        return numero;
    }

    public void setNumero(String numero) {
        this.numero = numero;
    }

    public String getFoto() {
        return foto;
    }

    public void setFoto(String foto) {
        this.foto = foto;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public LocalDate getDt_nasc() {
        return dt_nasc;
    }

    public void setDt_nasc(LocalDate dt_nasc) {
        this.dt_nasc = dt_nasc;
    }
}