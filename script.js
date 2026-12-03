const botaoAbrir = document.querySelector(".btn-abrir");
const botaoFechar = document.querySelector(".btn-fechar");
const body = document.querySelector("body");
const nav = document.querySelector(".nav-menu");

botaoAbrir.addEventListener("click", abrirMenu);
botaoFechar.addEventListener("click", fecharMenu);

function abrirMenu() {
    body.classList.add("escurecer");
    nav.classList.add("abrir");
}

function fecharMenu() {
    body.classList.remove("escurecer");
    nav.classList.remove("abrir");
}