function verificarAcceso() {
  let estaPagado = document.getElementById("estaPagado").checked;
  let plan = document.getElementById("plan").value;

  let nivelAcceso = "";

  if (!estaPagado) {
    nivelAcceso = "blocked";
  } 

  else if (plan === "premium") {
    nivelAcceso = "full";
  } 

  else if (plan === "basic") {
    nivelAcceso = "limited";
  }

  document.getElementById("resultado").innerText =
    "Nivel de acceso: " + nivelAcceso;
}