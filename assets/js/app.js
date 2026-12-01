/* A interface não armazena senhas nem tokens no navegador.
   O login só será ativado quando a API implementar sessão segura
   com cookie HttpOnly, Secure e SameSite. */
const form = document.querySelector("#login-form");
const message = document.querySelector("#login-message");
const button = document.querySelector("#login-button");

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  message.textContent = "Portal publicado como interface inicial. A autenticação ainda precisa ser configurada na API da Square Cloud.";
  button.blur();
});