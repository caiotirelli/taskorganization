


var tarefas       = [];
var filtroAtivo   = 'todas';


var inputTarefa   = document.getElementById('inputTarefa');
var btnAdicionar  = document.getElementById('btnAdicionar');
var listaTarefas  = document.getElementById('listaTarefas');
var listaVazia    = document.getElementById('listaVazia');
var contadorPend  = document.getElementById('contadorPendentes');
var contadorConc  = document.getElementById('contadorConcluidas');
var botoesFiltro  = document.querySelectorAll('.btn-filtro');


carregarDoArmazenamento();
renderizarLista();



btnAdicionar.addEventListener('click', function () {
  adicionarTarefa();
});

inputTarefa.addEventListener('keydown', function (evento) {
  if (evento.key === 'Enter') {
    adicionarTarefa();
  }
});

botoesFiltro.forEach(function (botao) {
  botao.addEventListener('click', function () {
    filtroAtivo = botao.getAttribute('data-filtro');

    botoesFiltro.forEach(function (b) {
      b.classList.remove('ativo');
    });
    botao.classList.add('ativo');

    renderizarLista();
  });
});



// Adiciona uma nova tarefa à lista
function adicionarTarefa() {
  var texto = inputTarefa.value.trim();

  if (texto === '') {
    inputTarefa.focus();
    return;
  }

  var novaTarefa = {
    id: Date.now(),
    texto: texto,
    concluida: false
  };

  tarefas.push(novaTarefa);
  inputTarefa.value = '';
  inputTarefa.focus();

  salvarNoArmazenamento();
  renderizarLista();
}

// Alterna o status de conclusão de uma tarefa
function alternarConclusao(id) {
  tarefas = tarefas.map(function (tarefa) {
    if (tarefa.id === id) {
      return { id: tarefa.id, texto: tarefa.texto, concluida: !tarefa.concluida };
    }
    return tarefa;
  });

  salvarNoArmazenamento();
  renderizarLista();
}

// Remove uma tarefa da lista
function excluirTarefa(id) {
  tarefas = tarefas.filter(function (tarefa) {
    return tarefa.id !== id;
  });

  salvarNoArmazenamento();
  renderizarLista();
}



// Renderiza a lista de acordo com o filtro ativo
function renderizarLista() {
  listaTarefas.querySelectorAll('.item-tarefa').forEach(function (el) {
    el.remove();
  });

  var tarefasFiltradas = filtrarTarefas();

  if (tarefasFiltradas.length === 0) {
    listaVazia.style.display = 'block';
    atualizarContadores();
    return;
  }

  listaVazia.style.display = 'none';

  tarefasFiltradas.forEach(function (tarefa) {
    var li = document.createElement('li');
    li.className = 'item-tarefa' + (tarefa.concluida ? ' concluida' : '');

    // Checkbox
    var checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'checkbox-tarefa';
    checkbox.checked = tarefa.concluida;
    checkbox.addEventListener('change', function () {
      alternarConclusao(tarefa.id);
    });

    // Texto
    var span = document.createElement('span');
    span.className = 'texto-tarefa';
    span.textContent = tarefa.texto;

    // Botão excluir
    var btnExcluir = document.createElement('button');
    btnExcluir.className = 'btn-excluir';
    btnExcluir.textContent = '✕';
    btnExcluir.title = 'Excluir tarefa';
    btnExcluir.addEventListener('click', function () {
      excluirTarefa(tarefa.id);
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(btnExcluir);
    listaTarefas.appendChild(li);
  });

  atualizarContadores();
}

// Retorna as tarefas conforme o filtro selecionado
function filtrarTarefas() {
  if (filtroAtivo === 'pendentes') {
    return tarefas.filter(function (t) { return !t.concluida; });
  }
  if (filtroAtivo === 'concluidas') {
    return tarefas.filter(function (t) { return t.concluida; });
  }
  return tarefas;
}

// Atualiza os contadores de pendentes e concluídas
function atualizarContadores() {
  var pendentes  = tarefas.filter(function (t) { return !t.concluida; }).length;
  var concluidas = tarefas.filter(function (t) { return t.concluida; }).length;

  contadorPend.textContent = pendentes  + (pendentes  === 1 ? ' pendente'  : ' pendentes');
  contadorConc.textContent = concluidas + (concluidas === 1 ? ' concluída' : ' concluídas');
}



// Salva as tarefas no navegador
function salvarNoArmazenamento() {
  localStorage.setItem('taskorganization_tarefas', JSON.stringify(tarefas));
}

// Carrega as tarefas salvas no navegador
function carregarDoArmazenamento() {
  var dados = localStorage.getItem('taskorganization_tarefas');
  if (dados) {
    try {
      tarefas = JSON.parse(dados);
    } catch (erro) {
      tarefas = [];
    }
  }
}
