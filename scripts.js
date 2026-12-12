const frutas = ["🍎", "🍌", "🍇", "🍓", "🍉", "🍍"];
const tabuleiro = document.querySelector('.tabuleiro');
const status = document.querySelector('#status');
let primeira = null, bloqueado = false, pares = 0;
let timer;
function iniciar() {
  clearTimeout(timer);
  primeira = null; bloqueado = false; pares = 0;
  status.textContent = 'Encontre os seis pares!';
  tabuleiro.innerHTML = '';
  const cartas = [...frutas, ...frutas];
  // Embaralha trocando posições aleatoriamente.
  for (let i = cartas.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cartas[i], cartas[j]] = [cartas[j], cartas[i]];
  }
  cartas.forEach(fruta => {
    const carta = document.createElement('button');
    carta.className = 'carta';
    carta.dataset.fruta = fruta;
    carta.innerHTML = `<span class="face">${fruta}</span>
      <span class="verso">?</span>`;
    carta.addEventListener('click', () => virar(carta));
    tabuleiro.appendChild(carta);
  });
}
function virar(carta) {
  if (bloqueado || carta.classList.contains('virada')) return;
  carta.classList.add('virada');
  if (!primeira) { primeira = carta; return; }
  if (primeira.dataset.fruta === carta.dataset.fruta) {
    primeira.classList.add('par'); carta.classList.add('par');
    primeira = null; pares++;
    status.textContent = `Pares: ${pares}/6`;
    if (pares === 6) status.textContent = 'Parabéns! Você venceu!';
  } else {
    bloqueado = true;
    timer = setTimeout(() => {
      primeira.classList.remove('virada');
      carta.classList.remove('virada');
      primeira = null; bloqueado = false;
    }, 1000);
  }
}
document.querySelector('#reiniciar').addEventListener('click', iniciar);
iniciar();