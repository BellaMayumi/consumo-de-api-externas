
// 1. CAPTURA DOS ELEMENTOS DO DOM
const form = document.getElementById('formulario-endereco');
const campoCep = document.getElementById('campo-cep');
const mensagemStatus = document.getElementById('mensagem-status');
const campoLogradouro = document.getElementById('campo-logradouro');
const campoBairro = document.getElementById('campo-bairro');
const campoCidade = document.getElementById('campo-cidade');
const campoEstado = document.getElementById('campo-estado');
const campoNumero = document.getElementById('campo-numero');
const botaoConcluir = document.querySelector('.botao-sucesso');

// 2. EVENTO DE CONSULTA DO CEP
form.addEventListener('submit', async (evento) => {
  evento.preventDefault();

  mensagemStatus.textContent = '';
  mensagemStatus.className = 'mensagem';

  const cepLimpo = campoCep.value.replace(/\D/g, '');

  if (cepLimpo.length !== 8) {
    exibirMensagem('O CEP informado deve conter exatamente 8 dígitos.', 'erro');
    limparCamposEndereco();
    return;
  }

  const url = `https://viacep.com.br/ws/${cepLimpo}/json/`;

  try {
    exibirMensagem('Consultando CEP nos servidores...', 'carregando');

    const resposta = await fetch(url);

    if (!resposta.ok) {
      throw new Error(`HTTP ${resposta.status}`);
    }

    const dados = await resposta.json();

    if (dados.erro) {
      exibirMensagem('CEP não encontrado na base de dados nacional.', 'erro');
      limparCamposEndereco();
      return;
    }

    campoLogradouro.value = dados.logradouro;
    campoBairro.value = dados.bairro;
    campoCidade.value = dados.localidade;
    campoEstado.value = dados.uf;

    mensagemStatus.textContent = '';
    campoNumero.focus();

  } catch (erro) {
    console.error('Falha de conexão com a API:', erro);

    exibirMensagem(
      'Não foi possível consultar o CEP. Verifique sua conexão e tente novamente.',
      'erro'
    );

    limparCamposEndereco();
  }
});

// 3. FUNÇÃO PARA LIMPAR OS CAMPOS
function limparCamposEndereco() {
  campoLogradouro.value = '';
  campoBairro.value = '';
  campoCidade.value = '';
  campoEstado.value = '';
}

// 4. FUNÇÃO PARA EXIBIR MENSAGENS
function exibirMensagem(texto, tipo) {
  mensagemStatus.textContent = texto;
  mensagemStatus.className = `mensagem ${tipo}`;
}

// 5. EVENTO DO BOTÃO CONCLUIR CADASTRO
botaoConcluir.addEventListener('click', () => {
  if (campoLogradouro.value === '') {
    alert('Primeiro, consulte um CEP válido.');
    return;
  }

  if (campoNumero.value.trim() === '') {
    alert('Preencha o número do endereço.');
    campoNumero.focus();
    return;
  }

  alert('Cadastro concluído com sucesso!');
});