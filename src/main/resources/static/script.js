const API_URL = 'http://localhost:3000/api/usuarios';

const formCadastro = document.getElementById('form-cadastro-perfil');

const elementosPerfil = {
    foto: document.getElementById('user-avatar'),
    nome: document.getElementById('user-name'),
    profissao: document.getElementById('user-profession'),
    genero: document.getElementById('user-gender'),
    dt_nasc: document.getElementById('user-birthdate'),
    email: document.getElementById('user-email'),
    biografia: document.getElementById('user-bio')
};

function formatarDataBR(dataISO) {
    if (!dataISO || !dataISO.includes('-')) return dataISO || 'Data não informada';
    const [ano, mes, dia] = dataISO.split('-');
    return `${dia}/${mes}/${ano}`;
}
function renderizarPerfilNaTela(usuario) {
    if (!usuario) return;

    if (elementosPerfil.nome) {
        elementosPerfil.nome.textContent = usuario.nome || 'Usuário sem nome';
    }
    if (elementosPerfil.profissao) {
        elementosPerfil.profissao.textContent = usuario.profissao || 'Profissão não informada';
    }
    if (elementosPerfil.genero) {
        elementosPerfil.genero.textContent = usuario.genero || 'Gênero não informado';
    }
    if (elementosPerfil.dt_nasc) {
        elementosPerfil.dt_nasc.textContent = formatarDataBR(usuario.dt_nasc);
    }
    if (elementosPerfil.email) {
        elementosPerfil.email.textContent = usuario.email || 'E-mail não informado';
    }
    if (elementosPerfil.biografia) {
        elementosPerfil.biografia.textContent = usuario.biografia || 'Sem biografia.';
    }

    const urlFoto = usuario.foto || usuario.avatar;
    if (urlFoto && elementosPerfil.foto) {
        elementosPerfil.foto.src = urlFoto;
        elementosPerfil.foto.onerror = () => {
            elementosPerfil.foto.src = './src/assets/img/Logo.svg';
        };
    }
}

async function carregarUsuario() {
    try {
        const resposta = await fetch(API_URL);
        if (!resposta.ok) throw new Error('API offline');

        const dados = await resposta.json();
        const usuario = Array.isArray(dados) ? dados[dados.length - 1] : dados;

        renderizarPerfilNaTela(usuario);
    } catch (erro) {
        const perfilSalvoLocal = localStorage.getItem('senamora_usuario');
        if (perfilSalvoLocal) {
            renderizarPerfilNaTela(JSON.parse(perfilSalvoLocal));
        }
    }
}

async function salvarUsuario(dadosUsuario) {
    try {
        const resposta = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(dadosUsuario)
        });

        if (!resposta.ok) throw new Error('Erro ao salvar na API');

        const usuarioCriado = await resposta.json();
        localStorage.setItem('senamora_usuario', JSON.stringify(usuarioCriado));
        renderizarPerfilNaTela(usuarioCriado);
    } catch (erro) {
        localStorage.setItem('senamora_usuario', JSON.stringify(dadosUsuario));
        renderizarPerfilNaTela(dadosUsuario);
    }
}

if (formCadastro) {
    formCadastro.addEventListener('submit', async (evento) => {
        evento.preventDefault();

        const novoUsuario = {
            nome: document.getElementById('nome').value.trim(),
            email: document.getElementById('email').value.trim(),
            profissao: document.getElementById('profissao').value.trim(),
            genero: document.getElementById('genero').value,
            dt_nasc: document.getElementById('nascimento').value,
            foto: document.getElementById('foto').value.trim(),
            biografia: document.getElementById('biografia').value.trim()
        };

        await salvarUsuario(novoUsuario);
        window.location.hash = 'meu-perfil';
    });
}

document.addEventListener('DOMContentLoaded', carregarUsuario);