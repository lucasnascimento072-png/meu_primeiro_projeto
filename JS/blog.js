document.getElementById("calcular").addEventListener("click", calcular);

function calcular() {
  let num1 = Number(document.getElementById("num1").value);
  let num2 = Number(document.getElementById("num2").value);

  if (isNaN(num1) || isNaN(num2)) {
    alert("Por favor, digite dois números válidos!");
    return;
  }

  // --- Tabuada do Número 2 ---
  let textoTabuada = "";
  for (let i = 1; i <= 10; i++) {
    textoTabuada += `${num2} x ${i} = ${num2 * i}<br>`;
  }
  document.getElementById("tabuada").innerHTML = textoTabuada;

  // --- Fatorial do Número 1 ---
  let fatorial = 1;
  for (let i = 1; i <= num1; i++) {
    fatorial *= i;
  }
  document.getElementById("fatorial").innerHTML = `${num1}! = ${fatorial}`;

  // --- Par ou Ímpar ---
  let textoParImpar = "";
  textoParImpar += (num1 % 2 === 0) ? `Número 1 (${num1}) é: Par<br>` : `Número 1 (${num1}) é Ímpar<br>`;
  textoParImpar += (num2 % 2 === 0) ? `Número 2 (${num2}) é: Par` : `Número 2 (${num2}) é Ímpar`;

  document.getElementById("PAIMP").innerHTML = textoParImpar;
}
function MudarTema() {
  document.body.classList.toggle("dark-mode");

  const botao = document.getElementById("temaBtn");
  const modoAtivo = document.body.classList.contains("dark-mode");

  botao.textContent = modoAtivo ? " Modo Claro" : " Modo Escuro";
}
