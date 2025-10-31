const ENDPOINT = "https://economia.awesomeapi.com.br/json/last/USD-BRL";

/** Formata número BRL com 4 casas decimais */
function fmtBRL(n) {
  const num = Number(n);
  return Number.isFinite(num)
    ? `R$ ${num.toLocaleString("pt-BR", { minimumFractionDigits: 4 })}`
    : "—";
}

async function fetchUsdBrl() {
  const res = await fetch(ENDPOINT, { method: "GET" });
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
  return res.json();
}

async function render() {
  const priceNowEl = document.getElementById("priceNow");
  const highEl = document.getElementById("high");
  const lowEl = document.getElementById("low");
  const updatedAtEl = document.getElementById("updatedAt");
  const errorEl = document.getElementById("error");

  try {
    const data = await fetchUsdBrl();

    const quote = data.USDBRL || Object.values(data)[0];

    priceNowEl.textContent = fmtBRL(quote?.bid ?? quote?.ask);
    highEl.textContent = fmtBRL(quote?.high);
    lowEl.textContent = fmtBRL(quote?.low);

    const stamp = quote?.create_date || quote?.createDate || "";
    if (stamp) updatedAtEl.textContent = `Atualizado em: ${stamp}`;
  } catch (err) {
    priceNowEl.textContent = "—";
    highEl.textContent = "—";
    lowEl.textContent = "—";
    errorEl.textContent = `Não foi possível obter a cotação: ${String(err).replace(/^Error:\s*/, "")}`;
    console.error(err);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("btn").addEventListener("click", render);
  render();
});
