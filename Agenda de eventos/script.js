// Puxa orçamentos do localStorage
let orcamentos = JSON.parse(localStorage.getItem("orcamentos")) || [];

// Elementos da primeira página
const listaOrcamentos = document.getElementById("listaOrcamentos");

function adicionarOrcamento() {
  const cliente = document.getElementById("cliente").value.trim();
  const telefone = document.getElementById("telefone").value.trim();
  const cidade = document.getElementById("cidade").value.trim();
  const data = document.getElementById("data").value;
  const valor = document.getElementById("valor").value.trim();
  const descricao = document.getElementById("descricao").value.trim();

  if (!cliente || !telefone || !cidade || !data || !valor || !descricao) {
    alert("Preencha todos os campos!");
    return;
  }

  const novoOrcamento = {
    cliente,
    telefone,
    cidade,
    data,
    valor,
    descricao,
    status: "pendente" // padrão
  };

  orcamentos.push(novoOrcamento);
  salvarDados();
  renderizarLista();
  limparCampos();
}

function limparCampos() {
  document.getElementById("cliente").value = "";
  document.getElementById("telefone").value = "";
  document.getElementById("cidade").value = "";
  document.getElementById("data").value = "";
  document.getElementById("valor").value = "";
  document.getElementById("descricao").value = "";
}

function salvarDados() {
  localStorage.setItem("orcamentos", JSON.stringify(orcamentos));
}

function aceitarEvento(index) {
  orcamentos[index].status = "aceito";
  salvarDados();
  renderizarLista();
}

function editarEvento(index) {
  const o = orcamentos[index];
  const novoCliente = prompt("Nome do Cliente:", o.cliente) || o.cliente;
  const novoTelefone = prompt("Telefone:", o.telefone) || o.telefone;
  const novaCidade = prompt("Cidade:", o.cidade) || o.cidade;
  const novaData = prompt("Data (AAAA-MM-DD):", o.data) || o.data;
  const novoValor = prompt("Valor (R$):", o.valor) || o.valor;
  const novaDescricao = prompt("Descrição:", o.descricao) || o.descricao;

  orcamentos[index] = {
    ...o,
    cliente: novoCliente,
    telefone: novoTelefone,
    cidade: novaCidade,
    data: novaData,
    valor: novoValor,
    descricao: novaDescricao
  };

  salvarDados();
  renderizarLista();
}

function excluirEvento(index) {
  if (confirm("Tem certeza que deseja excluir este evento?")) {
    orcamentos.splice(index, 1);
    salvarDados();
    renderizarLista();
  }
}

function renderizarLista() {
  if (!listaOrcamentos) return;

  listaOrcamentos.innerHTML = `
    <table border="1" cellpadding="5" style="width:100%; border-collapse:collapse;">
      <thead>
        <tr style="background:#6e0f05; color:white;">
          <th>Cliente</th>
          <th>Telefone</th>
          <th>Cidade</th>
          <th>Data</th>
          <th>Valor (R$)</th>
          <th>Descrição</th>
          <th>Status</th>
          <th>Ações</th>
        </tr>
      </thead>
      <tbody>
        ${orcamentos.map((o, index) => `
          <tr>
            <td>${o.cliente}</td>
            <td>${o.telefone}</td>
            <td>${o.cidade}</td>
            <td>${o.data}</td>
            <td>${Number(o.valor).toFixed(2)}</td>
            <td>${o.descricao}</td>
            <td style="font-weight:bold; color:${o.status === 'aceito' ? 'green' : 'orange'};">
              ${o.status}
            </td>
            <td>
              <button onclick="editarEvento(${index})">Editar</button>
              ${o.status === "pendente" ? `<button onclick="aceitarEvento(${index})">Aceitar</button>` : ""}
              <button onclick="excluirEvento(${index})" style="color:red;">Excluir</button>
            </td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  `;
}

// Executa na primeira página
if (listaOrcamentos) {
  renderizarLista();
}

// --------------------
// CÓDIGO DO CALENDÁRIO
// --------------------
const calendarDiv = document.getElementById("calendar");
const meses = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", 
               "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
const diasSemana = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

function renderizarCalendario() {
  if (!calendarDiv) return;
  calendarDiv.innerHTML = "";

  for(let ano = 2025; ano <= 2028; ano++) {
    for(let mes = 0; mes < 12; mes++) {
      const monthDiv = document.createElement("div");
      monthDiv.className = "month";

      const header = document.createElement("div");
      header.className = "month-header";
      header.textContent = `${meses[mes]} ${ano}`;
      monthDiv.appendChild(header);

      const daysHeader = document.createElement("div");
      daysHeader.className = "days-header";
      diasSemana.forEach(dia => {
        const d = document.createElement("div");
        d.textContent = dia;
        daysHeader.appendChild(d);
      });
      monthDiv.appendChild(daysHeader);

      const diasDiv = document.createElement("div");
      diasDiv.className = "days";

      const primeiroDia = new Date(ano, mes, 1);
      const primeiroDiaSemana = primeiroDia.getDay();

      for(let i=0; i<primeiroDiaSemana; i++) {
        const vazio = document.createElement("div");
        diasDiv.appendChild(vazio);
      }

      const ultimoDia = new Date(ano, mes+1, 0);

      for(let dia = 1; dia <= ultimoDia.getDate(); dia++) {
        const dataISO = `${ano}-${String(mes+1).padStart(2,"0")}-${String(dia).padStart(2,"0")}`;
        const divDia = document.createElement("div");

        const evento = orcamentos.find(o => o.data === dataISO);

        if(evento) {
          if(evento.status === "aceito") {
            divDia.className = "occupied";
          } else if(evento.status === "pendente") {
            divDia.className = "pending";
          }
          divDia.title = `Evento: ${evento.cliente}\nTelefone: ${evento.telefone}\nCidade: ${evento.cidade}`;
          divDia.addEventListener("click", () => {
            alert(
              `Evento:\n` +
              `Cliente: ${evento.cliente}\n` +
              `Telefone: ${evento.telefone}\n` +
              `Cidade: ${evento.cidade}\n` +
              `Descrição: ${evento.descricao}\n` +
              `Valor: R$${Number(evento.valor).toFixed(2)}\n` +
              `Status: ${evento.status}`
            );
          });
        } else {
          divDia.className = "available";
          divDia.title = "Data disponível";
        }

        divDia.textContent = dia;
        diasDiv.appendChild(divDia);
      }

      monthDiv.appendChild(diasDiv);
      calendarDiv.appendChild(monthDiv);
    }
  }
}

if (calendarDiv) {
  renderizarCalendario();
}
