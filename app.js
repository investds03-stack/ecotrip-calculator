// Confere se os dados e os elementos da página necessários estão disponíveis.
if (typeof ecoTripData === "undefined" || !Array.isArray(ecoTripData.routes)) {
  throw new Error("Os dados de rotas não foram carregados corretamente.");
}

const tripForm = document.getElementById("trip-form");
const routeSelect = document.getElementById("route");
const transportSelect = document.getElementById("transport");
const resultMessage = document.getElementById("result-message");
const resultDistance = document.getElementById("result-distance");
const resultEmissions = document.getElementById("result-emissions");
const resultCompensation = document.getElementById("result-compensation");

if (
  !tripForm ||
  !routeSelect ||
  !transportSelect ||
  !resultMessage ||
  !resultDistance ||
  !resultEmissions ||
  !resultCompensation
) {
  throw new Error("Não foi possível encontrar todos os elementos da calculadora no HTML.");
}

// Preenche o menu de rotas com a base de dados, sem repetir as rotas no HTML.
routeSelect.replaceChildren(new Option("Selecione uma rota", ""));

ecoTripData.routes.forEach((route, index) => {
  const option = new Option(
    `${route.origin} → ${route.destination}`,
    String(index)
  );
  routeSelect.add(option);
});

// Formatadores locais mantêm números e valores monetários legíveis em português.
const distanceFormatter = new Intl.NumberFormat("pt-BR", {
  maximumFractionDigits: 0
});
const emissionsFormatter = new Intl.NumberFormat("pt-BR", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});
const compensationFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: ecoTripData.compensation.currency
});

// Calcula e apresenta os valores quando o formulário é enviado.
tripForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const routeIndex = Number(routeSelect.value);
  const route = ecoTripData.routes[routeIndex];
  const transport = transportSelect.value;
  const emissionFactor =
    ecoTripData.emissionFactorsKgCo2PerPassengerKm[transport];
  const costPerKg = ecoTripData.compensation.estimatedCostPerKg;

  // Evita exibir um resultado incorreto se algum dado selecionado não for válido.
  if (
    !route ||
    !Number.isFinite(route.distanceKm) ||
    route.distanceKm <= 0 ||
    !Number.isFinite(emissionFactor) ||
    emissionFactor < 0 ||
    !Number.isFinite(costPerKg) ||
    costPerKg < 0
  ) {
    resultMessage.textContent =
      "Não foi possível calcular. Confira a rota e o meio de transporte selecionados.";
    resultDistance.textContent = "—";
    resultEmissions.textContent = "—";
    resultCompensation.textContent = "—";
    console.error("Cálculo EcoTrip não realizado: dados de entrada inválidos.");
    return;
  }

  const emissionsKg = route.distanceKm * emissionFactor;
  const compensationCost = emissionsKg * costPerKg;
  const transportName = transportSelect.selectedOptions[0].textContent;

  resultMessage.textContent =
    `Estimativa para a viagem de ${route.origin} a ${route.destination} de ${transportName}.`;
  resultDistance.textContent = `${distanceFormatter.format(route.distanceKm)} km`;
  resultEmissions.textContent = `${emissionsFormatter.format(emissionsKg)} kg de CO₂`;
  resultCompensation.textContent = compensationFormatter.format(compensationCost);

  // O resumo facilita conferir os valores pelo console do navegador.
  console.log("Resumo do cálculo EcoTrip:", {
    rota: `${route.origin} → ${route.destination}`,
    meioDeTransporte: transportName,
    distanciaKm: route.distanceKm,
    co2EmitidoKg: emissionsKg,
    custoEstimadoCompensacao: compensationCost
  });
});
