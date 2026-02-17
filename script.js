let dataAtual = new Date();

function renderizarCalendario() {
  const tbody = document.getElementById("dias");

  const fragment = document.createDocumentFragment();

  let primeiroDia = new Date(
    dataAtual.getFullYear(),
    dataAtual.getMonth(),
    1,
  ).getDay();
  let totalDias = new Date(
    dataAtual.getFullYear(),
    dataAtual.getMonth() + 1,
    0,
  ).getDate();

  let diaAtual = 1;
  let diaMesFuturo = 1;

  for (let semana = 0; semana < 6; semana++) {
    const tr = document.createElement("tr");

    for (let diaSemana = 0; diaSemana < 7; diaSemana++) {
      const td = document.createElement("td");

      if (semana === 0 && diaSemana < primeiroDia) {
        let diferencaDias = primeiroDia - 1 - diaSemana;
        let diaMesAnterior = totalDias - diferencaDias;
        td.textContent = diaMesAnterior;
        td.className = "outroMes";
      } else if (diaAtual > totalDias) {
        td.textContent = diaMesFuturo;
        diaMesFuturo++;
        td.className = "outroMes";
      } else {
        td.textContent = diaAtual;
        diaAtual++;
      }

      tr.appendChild(td);
    }

    fragment.appendChild(tr);
  }

  tbody.replaceChildren(fragment);
}

function atualizarCabecalho() {
  const mesAno = document.getElementById("mes__ano");

  let nomeMes = dataAtual.toLocaleDateString("pt-br", { month: "long" });
  nomeMes = nomeMes.charAt(0).toUpperCase() + nomeMes.slice(1);

  const ano = dataAtual.getFullYear();

  mesAno.textContent = `${nomeMes} ${ano}`;
}

document.getElementById("proximo__mes").addEventListener("click", () => {
  dataAtual.setMonth(dataAtual.getMonth() + 1);
  atualizarCabecalho();
  renderizarCalendario();
});

document.getElementById("anterior__mes").addEventListener("click", () => {
  dataAtual.setMonth(dataAtual.getMonth() - 1);
  atualizarCabecalho();
  renderizarCalendario();
});

atualizarCabecalho();
renderizarCalendario();
