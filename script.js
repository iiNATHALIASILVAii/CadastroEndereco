const form = document.getElementById('addressForm');
const cepInput = document.getElementById('cep');
const statusCep = document.getElementById('cepStatus');

// --- 1. WEB STORAGE ---
// Salva todos os campos no localStorage
const salvarDados = () => {
    const dados = {
        nome: document.getElementById('nome').value,
        sobrenome: document.getElementById('sobrenome').value,
        email: document.getElementById('email').value,
        cep: document.getElementById('cep').value,
        logradouro: document.getElementById('logradouro').value,
        bairro: document.getElementById('bairro').value,
        cidade: document.getElementById('cidade').value,
        estado: document.getElementById('estado').value,
        numero: document.getElementById('numero').value
    };
    localStorage.setItem('dadosUsuario', JSON.stringify(dados));
};

// Carrega os dados salvos ao iniciar a página
const carregarDados = () => {
    const dadosSalvos = localStorage.getItem('dadosUsuario');
    if (dadosSalvos) {
        const dados = JSON.parse(dadosSalvos);
        // Preenche cada campo
        Object.keys(dados).forEach(key => {
            if (document.getElementById(key)) {
                document.getElementById(key).value = dados[key];
            }
        });
    }
};

// --- 2. FETCH API (ViaCEP) ---
cepInput.addEventListener('blur', () => {
    const cep = cepInput.value.replace(/\D/g, '');
    
    if (cep.length !== 8) return;

    statusCep.style.display = 'block';

    fetch(`https://viacep.com.br/ws/${cep}/json/`)
        .then(res => res.json())
        .then(data => {
            if (!data.erro) {
                document.getElementById('logradouro').value = data.logradouro;
                document.getElementById('bairro').value = data.bairro;
                document.getElementById('cidade').value = data.localidade;
                document.getElementById('estado').value = data.uf;
                salvarDados(); // Salva após preencher via API
            } else {
                alert('CEP não encontrado!');
            }
        })
        .catch(() => alert('Erro ao buscar CEP.'))
        .finally(() => statusCep.style.display = 'none');
});

// --- 3. EVENTOS DE MONITORAMENTO ---
// Salva automaticamente sempre que o usuário digitar algo em qualquer campo
form.addEventListener('input', salvarDados);

// Previne o sumiço dos dados no submit e mostra um alerta de sucesso
form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Cadastro realizado com sucesso! Dados salvos localmente.');
});

// --- 4. TEMA (DARK MODE) ---
const botaoTema = document.getElementById('botaoTema');

// Ao carregar a pagina, verifica se ja existe um tema salvo no localSrorage
const temaSalvo = localStorage.getItem("tema");
if (temaSalvo === "dark") {
    document.body.classList.add("dark-mode");
    botaoTema.textContent = "🌙";
}

botaoTema.addEventListener("click", () => {
    // 1. altera a classe no body
    document.body.classList.toggle("dark-mode");

    // 2. verifica se ficou claro ou escuro e salva a escolha no localStorage
    const éDark = document.body.classList.contains("dark-mode");
    localStorage.setItem("tema", éDark ? "dark" : "light");

    // 3. Atualiza o icone do botão
    botaoTema.textContent = éDark ? "🌙" : "☀️";
});

// Chama a função para restaurar os dados salvos ao carregar a página
carregarDados();

// --- 5. RESET LOCAL STORAGE ---
const btnLimpar = document.getElementById('btnLimpar');

btnLimpar.addEventListener('click', () => {
    // 1. Pergunta se o usuário tem certeza 
    if (confirm("Deseja realmente limpar todos os dados salvos?")) {
        
        // 2. Limpa o formulário na tela
        form.reset(); 

        // 3. Remove especificamente os dados do usuário do Storage mas mantem o tema salvo
        localStorage.removeItem('dadosUsuario');
        
        alert("Dados removidos com sucesso!");
    }
});