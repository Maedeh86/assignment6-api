document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("countryInput");
  const button = document.getElementById("searchBtn");
  const result = document.getElementById("result");
  const errorMsg = document.getElementById("errorMsg");

  const lastSearch = localStorage.getItem("lastCountry");
  if (lastSearch) {
    input.value = lastSearch;
    fetchCountry(lastSearch);
  }

  button.addEventListener("click", () => {
    const country = input.value.trim();
    if (country) {
      localStorage.setItem("lastCountry", country);
      fetchCountry(country);
    }
  });

  async function fetchCountry(name) {
    result.innerHTML = "";
    errorMsg.textContent = "";

    try {
      const response = await fetch(`https://restcountries.com/v3.1/name/${name}`);
      if (!response.ok) {
        throw new Error("Country not found");
      }

      const data = await response.json();
      const country = data[0];

      const html = `
        <h2>${country.name.common}</h2>
        <img src="${country.flags.png}" alt="Flag of ${country.name.common}">
        <p><strong>Capital:</strong> ${country.capital ? country.capital[0] : 'N/A'}</p>
        <p><strong>Region:</strong> ${country.region}</p>
        <p><strong>Population:</strong> ${country.population.toLocaleString()}</p>
        <p><strong>Languages:</strong> ${country.languages ? Object.values(country.languages).join(", ") : 'N/A'}</p>
      `;
      result.innerHTML = html;
    } catch (error) {
      errorMsg.textContent = error.message;
    }
  }
});
