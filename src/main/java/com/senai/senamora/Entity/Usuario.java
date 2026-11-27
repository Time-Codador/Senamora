package com.senai.senamora.Entity;

import jakarta.persistence.*;

@Entity
@Table(name = "Usuarios")
public class Usuario {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;

    private String nome;
    private int idade;
    private String profissao;
    @Enumerated(EnumType.STRING)
    private Genero genero;
    private boolean verificado;
    private String biografia;
    private int numero;

    public Usuario() {
    }

    public Usuario(String nome, int idade, String profissao, Genero genero, boolean verificado, String biografia, int numero) {
        this.nome = nome;
        this.idade = idade;
        this.profissao = profissao;
        this.genero = genero;
        this.verificado = verificado;
        this.biografia = biografia;
        this.numero = numero;
    }

    public Usuario(long id, String nome, int idade, String profissao, Genero genero, boolean verificado, String biografia, int numero) {
        this.id = id;
        this.nome = nome;
        this.idade = idade;
        this.profissao = profissao;
        this.genero = genero;
        this.verificado = verificado;
        this.biografia = biografia;
        this.numero = numero;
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

    public int getIdade() {
        return idade;
    }

    public void setIdade(int idade) {
        this.idade = idade;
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

    public int getNumero() {
        return numero;
    }

    public void setNumero(int numero) {
        this.numero = numero;
    }
}