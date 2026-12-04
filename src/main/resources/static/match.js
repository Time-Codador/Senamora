const API_URL = 'http://localhost:3000/api/usuarios';

document.addEventListener("DOMContentLoaded", () => {
    // 1. Pega os dados salvos (verifique se a chave do localStorage é essa mesma)
    const dadosSalvos = localStorage.getItem("usuarioSenamora");

    if (dadosSalvos) {
        const usuario = JSON.parse(dadosSalvos);

        // 2. Seleciona os elementos do seu HTML
        const imgFoto = document.getElementById("user-foto");
        const nomeUsuario = document.getElementById("user-nome");
        const infoUsuario = document.getElementById("user-info");

        // 3. Atualiza a foto com segurança
        const urlFoto = usuario.foto || usuario.avatar;
        if (urlFoto && imgFoto) {
            imgFoto.src = urlFoto;
            imgFoto.onerror = () => {
                imgFoto.src = "Logo.svg";
            };
        }

        // 4. Atualiza nome e profissão (se os elementos existirem no HTML)
        if (nomeUsuario && usuario.nome) {
            nomeUsuario.textContent = usuario.nome.toUpperCase();
        }
        if (infoUsuario && usuario.profissao) {
            infoUsuario.textContent = `${usuario.profissao} • 98% de afinidade`;
        }
    }
});
