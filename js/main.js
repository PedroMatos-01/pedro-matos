const raiz = document.documentElement;
const botaoTema = document.getElementById("botao-tema");
const botoesFiltro = document.querySelectorAll(".filtros button");
const projetos = document.querySelectorAll(".projetos > li");
const aviso = document.querySelector(".vazio");

function atualizarBotao() {
  botaoTema.textContent = raiz.classList.contains("escuro") ? "Modo claro" : "Modo escuro";
}

botaoTema.addEventListener("click", function () {
  const escuro = raiz.classList.toggle("escuro");
  try {
    localStorage.setItem("tema", escuro ? "escuro" : "claro");
  } catch (e) {}
  atualizarBotao();
});
atualizarBotao();

botoesFiltro.forEach(function (botao) {
  botao.addEventListener("click", function () {
    const filtro = botao.dataset.filtro;
    let visiveis = 0;

    botoesFiltro.forEach(function (b) {
      b.setAttribute("aria-pressed", b === botao ? "true" : "false");
    });

    projetos.forEach(function (projeto) {
      const tecnologias = projeto.dataset.tecnologia.split(" ");
      const mostrar = filtro === "todos" || tecnologias.includes(filtro);
      projeto.hidden = !mostrar;
      if (mostrar) visiveis++;
    });

    aviso.hidden = visiveis > 0;
  });
});

document.querySelectorAll('a[href^="http"]').forEach(function (link) {
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});