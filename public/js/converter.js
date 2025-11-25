// ここからコードを書いてください
export function setupConverter() {
  const converterForm = document.querySelector(".converter-form");
  const inputField = document.querySelector(".converter-input");
  const fromSelect = document.querySelector(".converter-from");
  const toSelect = document.querySelector(".converter-to");
  const resultDiv = document.querySelector(".converter-result");

  const lengthUnit = [
    { name: "meter", base: 1 },
    { name: "kilometer", base: 1000 },
    { name: "centimeter", base: 0.01 },
    { name: "millimeter", base: 0.001 },
    { name: "inch", base: 0.0254 },
    { name: "foot", base: 0.3048 },
    { name: "yard", base: 0.9144 },
    { name: "mile", base: 1609.344 },
  ];
  lengthUnit.forEach((unit) => {
    const optionFrom = document.createElement("option");
    optionFrom.value = unit.base;
    optionFrom.textContent = unit.name;

    const optionTo = document.createElement("option");
    optionTo.value = unit.base;
    optionTo.textContent = unit.name;

    fromSelect.appendChild(optionFrom);
    toSelect.appendChild(optionTo);
  });

  fromSelect.selectedIndex = 0;
  toSelect.selectedIndex = 1;

  function converter() {
    const inputValue = parseFloat(inputField.value);
    if (isNaN(inputValue)) {
      resultDiv.textContent = "Please enter a valid number";
      return;
    }
    const fromBase = parseFloat(fromSelect.value);
    const toBase = parseFloat(toSelect.value);

    const convertedValue = (inputValue * fromBase) / toBase;

    const fromUnitName =
      fromSelect.options[fromSelect.selectedIndex].textContent;
    const toUnitName = toSelect.options[toSelect.selectedIndex].textContent;

    resultDiv.textContent = `${inputValue} ${fromUnitName} = ${convertedValue.toFixed(
      3
    )} ${toUnitName}`;
  }

  converterForm.addEventListener("input", converter);
  fromSelect.addEventListener("change", converter);
  toSelect.addEventListener("change", converter);

  converter();
}
