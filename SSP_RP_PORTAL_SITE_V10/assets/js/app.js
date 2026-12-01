window.SSP_CONFIG = window.SSP_CONFIG || { API_BASE_URL: "" };
const $ = (id) => document.getElementById(id);
const form = $("login-form");
const msg = $("login-message");
const btn = $("login-button");
$("menu-toggle")?.addEventListener("click", () => $("navlinks")?.classList.toggle("open"));
document.querySelectorAll(".navlinks a").forEach(a => a.addEventListener("click", () => $("navlinks")?.classList.remove("open")));
form?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const api = (window.SSP_CONFIG.API_BASE_URL || "").replace(/\/$/, "");
  if (!api) {
    msg.textContent = "A interface está publicada. A API ainda não foi configurada na Square Cloud; não use credenciais reais neste momento.";
    return;
  }
  btn.disabled = true;
  msg.textContent = "Verificando credenciais…";
  try {
    const response = await fetch(api + "/v1/auth/login", {
      method: "POST", credentials: "include",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify({username:$("username").value.trim(), password:$("password").value})
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Não foi possível autenticar.");
    msg.textContent = "Acesso autorizado. Carregando painel…";
    window.location.href = "./painel.html";
  } catch (error) { msg.textContent = error.message; }
  finally { btn.disabled = false; }
});
