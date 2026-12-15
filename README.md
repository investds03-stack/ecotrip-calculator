# 🌱 Calculadora EcoTrip

Simulador de impacto ambiental para viagens entre cidades brasileiras, desenvolvido como Desafio de Projeto do bootcamp de **GitHub Copilot** da [DIO](https://www.dio.me).

🔗 **Acesse a calculadora online:** [Calculadora EcoTrip (GitHub Pages)](https://investds03-stack.github.io/ecotrip-calculator/)

---

## 🎯 O que a calculadora faz e como usar
A aplicação permite estimar a pegada de carbono de uma viagem de forma simples e rápida:
1. Escolha uma **rota** entre cidades brasileiras na lista.
2. Selecione o **meio de transporte** (**Carro**, **Ônibus** ou **Avião**).
3. Clique em **Calcular Impacto** para ver a distância, a emissão estimada de **CO₂ (kg)** e o **custo estimado de compensação (R$)**.
4. Os valores calculados também são registrados no **Console do navegador** (`F12` → aba *Console*).

---

## 🧮 Como o cálculo funciona
O cálculo usa fatores de emissão aproximados (em kg de CO₂ por passageiro-km) e um valor de referência para compensação de carbono:

1. **Emissão de CO₂ (kg):**
   `Distância (km) × Fator de emissão do transporte`
   - Carro: `0,192 kg CO₂/km`
   - Ônibus: `0,027 kg CO₂/km`
   - Avião: `0,133 kg CO₂/km`
2. **Custo estimado de compensação (R$):**
   `CO₂ emitido (kg) × R$ 0,05 por kg` *(equivalente a R$ 50,00 por tonelada de CO₂)*.

---

## 🛠️ Ordem de construção e uso do GitHub Copilot
O projeto foi construído passo a passo no **VS Code** com o **GitHub Copilot em modo agente**, pedindo um arquivo por vez:
1. `routes-data.js`: base simulada de rotas, fatores de emissão e preço de compensação.
2. `index.html`: estrutura semântica da página e formulário.
3. `style.css`: estilização visual responsiva.
4. `app.js`: lógica de cálculo, preenchimento dinâmico das rotas, formatação e logs no console.

### Exemplo de prompt que funcionou bem:
> *"Estou construindo o projeto 'Calculadora EcoTrip' sem frameworks, apenas HTML, CSS e JavaScript puro. Crie um arquivo chamado `routes-data.js` com uma base simulada de rotas entre cidades brasileiras (pelo menos 6 rotas conhecidas com distância em km) e os fatores de emissão de CO2 por km para cada meio de transporte (carro, ônibus e avião), além de um valor estimado para compensação. Comente o código de forma clara para um iniciante entender."*

---

## 📸 Demonstração
<img width="711" height="575" alt="Captura de tela 2026-12-14 214738" src="https://github.com/user-attachments/assets/a4bfabff-093a-47e8-bdc8-c1197eb61b07" />
 

---

## 💻 Tecnologias utilizadas
- **HTML5** semântico
- **CSS3** responsivo
- **JavaScript** puro (sem frameworks)
- **GitHub Copilot** (modo agente no VS Code)
- **GitHub Pages** para publicação
