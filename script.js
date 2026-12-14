
const applianceSelect = document.getElementById("appliance");
const cycleFields = document.getElementById("cycle-fields");
const powerFields = document.getElementById("power-fields");

const energyInput = document.getElementById("energy-per-cycle");
const cyclesInput = document.getElementById("cycles-per-week");
const powerInput = document.getElementById("power");
const hoursInput = document.getElementById("hours-per-day");
const daysInput = document.getElementById("days-per-week");
const priceInput = document.getElementById("electricity-price");

const calculateButton = document.getElementById("calculate");
const errorMessage = document.getElementById("error-message");

const monthlyCostElement = document.getElementById("monthly-cost");
const dailyCostElement = document.getElementById("daily-cost");
const weeklyCostElement = document.getElementById("weekly-cost");
const yearlyCostElement = document.getElementById("yearly-cost");
const monthlyConsumptionElement = document.getElementById("monthly-consumption");

const moneyFormatter = new Intl.NumberFormat("it-IT", {
  style: "currency",
  currency: "EUR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});

const appliances = {
  washing: { mode: "cycle", energy: 0.8, frequency: 4 },
  dishwasher: { mode: "cycle", energy: 1, frequency: 5 },
  dryer: { mode: "cycle", energy: 2, frequency: 3 },
  fridge: { mode: "cycle", energy: 0.8, frequency: 7 },
  oven: { mode: "cycle", energy: 1.5, frequency: 3 },
  tv: { mode: "power", power: 100, hours: 5, days: 7 },
  computer: { mode: "power", power: 250, hours: 4, days: 5 },
  aircon: { mode: "power", power: 1000, hours: 5, days: 5 },
  custom: { mode: "cycle", energy: 1, frequency: 3 }
};

function formatMoney(value) {
  return moneyFormatter.format(value);
}

function updateApplianceFields() {
  const selected = applianceSelect.value;
  const settings = appliances[selected];

  errorMessage.textContent = "";

  if (settings.mode === "cycle") {
    cycleFields.classList.remove("hidden");
    powerFields.classList.add("hidden");

    energyInput.value = settings.energy;
    cyclesInput.value = settings.frequency;

    const energyLabel = document.querySelector(
      'label[for="energy-per-cycle"]'
    );

    const frequencyLabel = document.querySelector(
      'label[for="cycles-per-week"]'
    );

    if (selected === "fridge") {
      energyLabel.textContent = "Consumo giornaliero (kWh)";
      frequencyLabel.textContent = "Giorni di funzionamento alla settimana";
    } else {
      energyLabel.textContent = "Consumo per ciclo (kWh)";
      frequencyLabel.textContent = "Utilizzi alla settimana";
    }
  } else {
    cycleFields.classList.add("hidden");
    powerFields.classList.remove("hidden");

    powerInput.value = settings.power;
    hoursInput.value = settings.hours;
    daysInput.value = settings.days;
  }

  calculateCosts();
}

function calculateCosts() {
  errorMessage.textContent = "";

  const price = Number(priceInput.value);

  if (
    priceInput.value.trim() === "" ||
    !Number.isFinite(price) ||
    price < 0
  ) {
    errorMessage.textContent = "Inserisci un prezzo dell'energia valido.";
    return;
  }

  let weeklyEnergy = 0;

  if (appliances[applianceSelect.value].mode === "cycle") {
    const energy = Number(energyInput.value);
    const frequency = Number(cyclesInput.value);

    if (
      energyInput.value.trim() === "" ||
      cyclesInput.value.trim() === "" ||
      !Number.isFinite(energy) ||
      !Number.isFinite(frequency) ||
      energy < 0 ||
      frequency < 0
    ) {
      errorMessage.textContent = "Inserisci valori di consumo validi.";
      return;
    }

    weeklyEnergy = energy * frequency;
  } else {
    const power = Number(powerInput.value);
    const hours = Number(hoursInput.value);
    const days = Number(daysInput.value);

    if (
      powerInput.value.trim() === "" ||
      hoursInput.value.trim() === "" ||
      daysInput.value.trim() === "" ||
      !Number.isFinite(power) ||
      !Number.isFinite(hours) ||
      !Number.isFinite(days) ||
      power < 0 ||
      hours < 0 ||
      hours > 24 ||
      days < 0 ||
      days > 7
    ) {
      errorMessage.textContent = "Inserisci valori di utilizzo validi.";
      return;
    }

    weeklyEnergy = (power / 1000) * hours * days;
  }

  const dailyEnergy = weeklyEnergy / 7;
  const monthlyEnergy = weeklyEnergy * 52 / 12;
  const yearlyEnergy = weeklyEnergy * 52;

  const dailyCost = dailyEnergy * price;
  const weeklyCost = weeklyEnergy * price;
  const monthlyCost = monthlyEnergy * price;
  const yearlyCost = yearlyEnergy * price;

  monthlyCostElement.textContent = formatMoney(monthlyCost);
  dailyCostElement.textContent = formatMoney(dailyCost);
  weeklyCostElement.textContent = formatMoney(weeklyCost);
  yearlyCostElement.textContent = formatMoney(yearlyCost);

  monthlyConsumptionElement.textContent =
    monthlyEnergy.toFixed(2).replace(".", ",") + " kWh";
}

applianceSelect.addEventListener("change", updateApplianceFields);
calculateButton.addEventListener("click", calculateCosts);

[
  energyInput,
  cyclesInput,
  powerInput,
  hoursInput,
  daysInput,
  priceInput
].forEach((input) => {
  input.addEventListener("input", calculateCosts);
});

updateApplianceFields();
