// Saldo inicial
let saldoAtual = 0;

// Ao carregar a página, foca no campo de saldo
window.addEventListener('DOMContentLoaded', () => {
  document.getElementById('saldo').focus();
});

function adicionar() {
  const inputSaldo = document.getElementById('saldo');
  const inputNome  = document.getElementById('nome');
  const inputValor = document.getElementById('valor');

  const nome  = inputNome.value.trim();
  const valor = parseFloat(inputValor.value);

  // Define saldo inicial na primeira vez
  if (saldoAtual === 0 && inputSaldo.value !== '') {
    saldoAtual = parseFloat(inputSaldo.value);
    inputSaldo.disabled = true; // trava o campo após definir
    inputSaldo.style.opacity = '0.5';
  }

  // Validações
  if (!nome) {
    shake(inputNome);
    inputNome.focus();
    return;
  }

  if (isNaN(valor) || valor <= 0) {
    shake(inputValor);
    inputValor.focus();
    return;
  }

  if (valor > saldoAtual) {
    shake(inputValor);
    mostrarAviso('Saldo insuficiente!');
    return;
  }

  // Desconta do saldo
  saldoAtual -= valor;
  atualizarSaldo();

  // Adiciona item na lista
  adicionarItem(nome, valor);

  // Limpa os campos
  inputNome.value  = '';
  inputValor.value = '';
  inputNome.focus();
}

function atualizarSaldo() {
  const el = document.getElementById('saldoAtual');
  el.textContent = saldoAtual.toFixed(2);

  // Muda a cor do saldo conforme o valor
  if (saldoAtual <= 0) {
    el.style.color = '#ff4d4d';
  } else if (saldoAtual < 100) {
    el.style.color = '#FFA500';
  } else {
    el.style.color = '#FFD700';
  }
}

function adicionarItem(nome, valor) {
  const lista = document.getElementById('lista');

  const li = document.createElement('li');
  li.style.display        = 'flex';
  li.style.justifyContent = 'space-between';
  li.style.alignItems     = 'center';
  li.style.opacity        = '0';
  li.style.transform      = 'translateY(8px)';
  li.style.transition     = 'opacity 0.3s, transform 0.3s';

  li.innerHTML = `
    <span style="color:#ddd; font-size:14px;">${nome}</span>
    <span style="color:#ff6b6b; font-size:14px; font-weight:500;">− R$ ${valor.toFixed(2)}</span>
  `;

  lista.prepend(li);

  // Animação de entrada
  requestAnimationFrame(() => {
    li.style.opacity   = '1';
    li.style.transform = 'translateY(0)';
  });
}

// Animação de erro (tremor)
function shake(el) {
  el.style.borderColor = '#ff4d4d';
  el.style.animation   = 'shake 0.3s ease';

  el.addEventListener('animationend', () => {
    el.style.animation   = '';
    el.style.borderColor = '';
  }, { once: true });
}

// Aviso temporário de erro
function mostrarAviso(msg) {
  let aviso = document.getElementById('aviso');
  if (!aviso) {
    aviso = document.createElement('p');
    aviso.id = 'aviso';
    aviso.style.cssText = `
      color: #ff4d4d;
      font-size: 13px;
      text-align: center;
      margin-top: 8px;
      opacity: 0;
      transition: opacity 0.2s;
    `;
    document.querySelector('button').after(aviso);
  }

  aviso.textContent = msg;
  aviso.style.opacity = '1';

  setTimeout(() => { aviso.style.opacity = '0'; }, 2500);
}

// Pressionar Enter nos inputs chama adicionar()
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('input').forEach(input => {
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') adicionar();
    });
  });
});