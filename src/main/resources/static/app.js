// IMPORTANTE: Confira se o @RequestMapping no UsuarioController é "/usuarios"
const API_URL = "http://localhost:8080";

let usuarioLogadoId = 1;
let filaUsuarios = [];
let indiceAtual = 0;

function mudarTela(nomeTela, botao) {
    document.querySelectorAll('.tela').forEach(t => t.classList.remove('ativa'));
    document.querySelectorAll('nav button').forEach(b => b.classList.remove('active'));

    document.getElementById(`tela-${nomeTela}`).classList.add('ativa');
    botao.classList.add('active');

    if (nomeTela === 'matches') carregarMatches();
    if (nomeTela === 'descobrir') carregarUsuarios();
}

function calcularIdade(dtNasc) {
    if (!dtNasc) return '';
    const hoje = new Date();
    const nasc = new Date(dtNasc + 'T00:00:00');
    let idade = hoje.getFullYear() - nasc.getFullYear();
    const m = hoje.getMonth() - nasc.getMonth();
    if (m < 0 || (m === 0 && hoje.getDate() < nasc.getDate())) {
        idade--;
    }
    return idade;
}

async function carregarUsuarios() {
    try {
        const res = await fetch(`${API_URL}/usuarios`);
        if (!res.ok) throw new Error(`Erro HTTP ${res.status}`);

        const usuarios = await res.json();
        filaUsuarios = usuarios.filter(u => u.id !== usuarioLogadoId);
        indiceAtual = 0;
        renderizarCard();
    } catch (err) {
        console.error("Erro ao buscar usuários:", err);
        document.getElementById('card-nome').innerText = "Erro de conexão";
        document.getElementById('card-profissao').style.display = 'none';
        document.getElementById('card-genero').style.display = 'none';
        document.getElementById('card-biografia').innerText = "Verifique se o Spring Boot está rodando, se @CrossOrigin está ativo e se a rota é /usuarios.";
    }
}

function renderizarCard() {
    const card = document.getElementById('card-container');
    const tagProfissao = document.getElementById('card-profissao');
    const tagGenero = document.getElementById('card-genero');

    if (indiceAtual >= filaUsuarios.length) {
        card.style.backgroundImage = 'none';
        document.getElementById('card-nome').innerText = "Acabou por hoje!";
        tagProfissao.style.display = 'none';
        tagGenero.style.display = 'none';
        document.getElementById('card-biografia').innerText = "Não há mais perfis disponíveis.";
        return;
    }

    const u = filaUsuarios[indiceAtual];
    const idade = calcularIdade(u.dt_nasc);
    const seloVerificado = u.verificado ? ' ✔' : '';

    document.getElementById('card-nome').innerText = `${u.nome}${idade ? ', ' + idade : ''}${seloVerificado}`;

    tagProfissao.style.display = u.profissao ? 'inline-block' : 'none';
    tagProfissao.innerText = u.profissao || '';

    tagGenero.style.display = u.genero ? 'inline-block' : 'none';
    tagGenero.innerText = u.genero || '';

    document.getElementById('card-biografia').innerText = u.biografia || 'Sem biografia.';

    const urlFoto = u.foto || `https://ui-avatars.com{encodeURIComponent(u.nome)}&size=500&background=random`;
    card.style.backgroundImage = `url('${urlFoto}')`;
}

async function curtirUsuario() {
    if (indiceAtual >= filaUsuarios.length) return;
    const alvo = filaUsuarios[indiceAtual];

    try {
        const res = await fetch(`${API_URL}/matches/curtir`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                origemId: usuarioLogadoId,
                destinoId: alvo.id
            })
        });

        const resultado = await res.json();
        if (resultado && (resultado.match === true || resultado.id)) {
            document.getElementById('texto-match').innerText = `Você e ${alvo.nome} se curtiram!`;
            document.getElementById('modal-match').style.display = 'flex';
        }
    } catch (err) {
        console.error("Erro ao curtir:", err);
    }

    indiceAtual++;
    renderizarCard();
}

function rejeitarUsuario() {
    if (indiceAtual >= filaUsuarios.length) return;
    indiceAtual++;
    renderizarCard();
}

function fecharModal() {
    document.getElementById('modal-match').style.display = 'none';
}

async function carregarMatches() {
    const lista = document.getElementById('lista-matches');
    try {
        const res = await fetch(`${API_URL}/matches/${usuarioLogadoId}`);
        const matches = await res.json();

        if (!matches.length) {
            lista.innerHTML = "<p>Nenhum match ainda.</p>";
            return;
        }

        lista.innerHTML = matches.map(m => {
            const parceiro = m.usuario1?.id === usuarioLogadoId ? m.usuario2 : m.usuario1;
            const nome = parceiro ? parceiro.nome : "Match #" + m.id;
            const infoExtra = parceiro?.profissao ? ` • ${parceiro.profissao}` : '';
            return `
                <div class="match-item">
                    <div class="match-avatar">${nome.charAt(0).toUpperCase()}</div>
                    <div>
                        <strong>${nome}</strong>
                        <p style="font-size: 0.85rem; color: #666;">Deu match!${infoExtra}</p>
                    </div>
                </div>
            `;
        }).join('');
    } catch (err) {
        lista.innerHTML = "<p>Erro ao carregar matches.</p>";
    }
}

document.getElementById('form-usuario').addEventListener('submit', async (e) => {
    e.preventDefault();

    const novoUsuario = {
        nome: document.getElementById('nome').value,
        profissao: document.getElementById('profissao').value,
        genero: document.getElementById('genero').value,
        verificado: document.getElementById('verificado').checked,
        biografia: document.getElementById('biografia').value,
        numero: document.getElementById('numero').value, // Enviado como String
        foto: document.getElementById('foto').value,
        email: document.getElementById('email').value,
        dt_nasc: document.getElementById('dt_nasc').value
    };

    try {
        const res = await fetch(`${API_URL}/usuarios`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(novoUsuario)
        });

        if (res.ok) {
            alert(`Usuário ${novoUsuario.nome} cadastrado com sucesso!`);
            e.target.reset();
            carregarUsuarios(); // Atualiza a lista do Explorar
        } else {
            const erroTexto = await res.text();
            console.error("Detalhe do erro:", erroTexto);
            alert(`Erro ${res.status} ao salvar usuário. Verifique o console do IntelliJ.`);
        }
    } catch (err) {
        console.error(err);
        alert("Falha na comunicação com o backend.");
    }
});


carregarUsuarios();
