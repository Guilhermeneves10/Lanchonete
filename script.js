// Selecionar elementos
const inputPedido = document.getElementById('inputPedido');
const btnAdicionar = document.getElementById('btnAdicionar');
const listaPedidos = document.getElementById('listaPedidos');
const btnAtender = document.getElementById('btnAtender');
const btnApagarTodos = document.getElementById('btnApagarTodos');
const pedidoAtual = document.getElementById('pedidoAtual');

// Array para armazenar os pedidos
let pedidos = [];

// Função para atualizar o status do pedido atual
function atualizarStatus() {
    if (pedidoAtual.textContent.startsWith("Atendendo")) {
        return;
    }
    const aguardando = pedidos.filter(p => !p.atendido).length;
    if (aguardando === 0) {
        pedidoAtual.textContent = "Nenhum pedido sendo atendido";
    } else {
        const plural = aguardando > 1 ? "s" : "";
        pedidoAtual.textContent = `tem ${aguardando} pedido${plural} aguardando atendimento!`;
    }
}

// Função para adicionar pedido
btnAdicionar.addEventListener('click', () => {
    const pedido = inputPedido.value.trim();
    if (pedido !== '') {
        pedidos.push({texto: pedido, atendido: false});
        atualizarLista();
        atualizarStatus();
        inputPedido.value = '';
    }
});

// Evento para adicionar pedido com Enter
inputPedido.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        btnAdicionar.click();
    }
});

// Função para atender próximo pedido
btnAtender.addEventListener('click', () => {
    const proximo = pedidos.find(p => !p.atendido);
    if (proximo) {
        proximo.atendido = true;
        pedidoAtual.textContent = `Atendendo: ${proximo.texto}`;
        atualizarLista();
    } else {
        pedidoAtual.textContent = 'Nenhum pedido sendo atendido';
    }
});

// Função para apagar todos os pedidos
btnApagarTodos.addEventListener('click', () => {
    pedidos = [];
    pedidoAtual.textContent = "Nenhum pedido sendo atendido";
    atualizarLista();
});

// Função para atualizar a lista na tela
function atualizarLista() {
    listaPedidos.innerHTML = '';
    pedidos.forEach((pedido, index) => {
        const li = document.createElement('li');
        
        const span = document.createElement('span');
        span.textContent = pedido.texto;
        if (pedido.atendido) {
            span.style.textDecoration = 'line-through';
        }
        
        const btnRemover = document.createElement('button');
        btnRemover.textContent = 'x';
        btnRemover.addEventListener('click', () => {
            pedidos.splice(index, 1);
            atualizarLista();
            atualizarStatus();
        });
        
        li.appendChild(span);
        li.appendChild(btnRemover);
        listaPedidos.appendChild(li);
    });
}
