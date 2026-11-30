(function() {
  let carrinho = [];

  const resumoContainer = document.getElementById('resumoAluguel');
  const totalSpan = document.querySelector('#totalPagar span');
  const mensagemFeedback = document.getElementById('mensagemFeedback');
  const btnLimpar = document.getElementById('btnLimpar');
  const todosBotoesAlugar = document.querySelectorAll('.btn-alugar');

  function formatarPreco(valor) {
    return `R$ ${valor.toFixed(2).replace('.', ',')}`;
  }

  function atualizarCarrinho() {
    resumoContainer.innerHTML = '';

    if (carrinho.length === 0) {
      resumoContainer.innerHTML = `<div class="resumo-item"><i class="fas fa-shopping-bag"></i> Nenhuma cadeira selecionada</div>`;
      totalSpan.textContent = 'R$ 0';
      return;
    }

    let total = 0;
    carrinho.forEach(item => {
      const subtotal = item.preco * item.quantidade;
      total += subtotal;

      const divItem = document.createElement('div');
      divItem.className = 'resumo-item';
      divItem.innerHTML = `
        <i class="fas fa-chair"></i>
        ${item.nome} (${item.quantidade}x) 
        <strong style="margin-left: 6px;">${formatarPreco(subtotal)}</strong>
      `;
      resumoContainer.appendChild(divItem);
    });

    totalSpan.textContent = formatarPreco(total);
  }

  function mostrarMensagem(texto, corFundo = '#fff8e1', corTexto = '#0d47a1') {
    mensagemFeedback.textContent = texto;
    mensagemFeedback.style.background = corFundo;
    mensagemFeedback.style.color = corTexto;
    mensagemFeedback.style.transition = '0.2s';
    clearTimeout(window.mensagemTimeout);
    window.mensagemTimeout = setTimeout(() => {
      mensagemFeedback.textContent = 'Selecione suas cadeiras e aproveite o sol! ☀️';
      mensagemFeedback.style.background = '#fff8e1';
      mensagemFeedback.style.color = '#0d47a1';
    }, 3000);
  }

  function adicionarAoCarrinho(id, nome, preco) {
    const itemExistente = carrinho.find(item => item.id === id);

    if (itemExistente) {
      itemExistente.quantidade += 1;
    } else {
      carrinho.push({
        id: id,
        nome: nome,
        preco: preco,
        quantidade: 1
      });
    }

    atualizarCarrinho();
    mostrarMensagem(`✅ ${nome} adicionada ao aluguel!`, '#e3f2fd', '#0d47a1');
  }

  function limparCarrinho() {
    if (carrinho.length === 0) {
      mostrarMensagem('O carrinho já está vazio!', '#fff3cd', '#856404');
      return;
    }
    carrinho = [];
    atualizarCarrinho();
    mostrarMensagem('🧹 Aluguel limpo. Escolha novas cadeiras!', '#e3f2fd', '#0d47a1');
  }

  todosBotoesAlugar.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const id = Number(btn.dataset.id);
      const nome = btn.dataset.nome;
      const preco = parseFloat(btn.dataset.preco);
      adicionarAoCarrinho(id, nome, preco);
    });
  });

  btnLimpar.addEventListener('click', limparCarrinho);

  atualizarCarrinho();

  setTimeout(() => {
    mostrarMensagem('☀️ Bom dia! Aproveite as melhores cadeiras da praia!', '#ffd54f', '#0d47a1');
  }, 600);
})();