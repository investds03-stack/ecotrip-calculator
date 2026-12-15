// Base de dados de exemplo da Calculadora EcoTrip.
// As distâncias são estimativas de ida e servem para simulações, não para navegação.
const ecoTripData = {
  // Rotas conhecidas entre cidades brasileiras, com distância aproximada em quilômetros.
  routes: [
    { origin: "São Paulo", destination: "Rio de Janeiro", distanceKm: 430 },
    { origin: "Rio de Janeiro", destination: "Belo Horizonte", distanceKm: 440 },
    { origin: "São Paulo", destination: "Brasília", distanceKm: 1015 },
    { origin: "Curitiba", destination: "Florianópolis", distanceKm: 300 },
    { origin: "Salvador", destination: "Recife", distanceKm: 805 },
    { origin: "Porto Alegre", destination: "São Paulo", distanceKm: 1120 },
    { origin: "Manaus", destination: "Belém", distanceKm: 1290 }
  ],

  // Emissão estimada por passageiro e por quilômetro, em kg de CO2.
  // Os valores são aproximados e podem variar conforme o veículo, ocupação e operação.
  emissionFactorsKgCo2PerPassengerKm: {
    car: 0.192,
    bus: 0.027,
    airplane: 0.133
  },

  // Valor de referência ilustrativo para estimar a compensação das emissões.
  // R$ 50 por tonelada equivalem a R$ 0,05 por quilograma (1 tonelada = 1.000 kg).
  compensation: {
    currency: "BRL",
    estimatedCostPerTonne: 50,
    estimatedCostPerKg: 0.05
  }
};
