// API KEY

const apiKey =
  "c3ddf4a25ad18d1c2730d8a309978b7a";

// ELEMENTS

const form =
  document.getElementById("weather-form");

const cityInput =
  document.getElementById("city-input");

const cityName =
  document.getElementById("city-name");

const temperature =
  document.getElementById("temperature");

const humidity =
  document.getElementById("humidity");

const windSpeed =
  document.getElementById("wind-speed");

const weatherCondition =
  document.getElementById("weather-condition");

const errorMessage =
  document.getElementById("error-message");

// FETCH WEATHER

async function getWeather(city) {

  try {

    errorMessage.textContent = "";

    const response =
      await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );

    // ERROR HANDLING

    if (!response.ok) {

      throw new Error(
        "City not found"
      );

    }

    // JSON PARSE

    const data =
      await response.json();

    // DYNAMIC RENDER

    cityName.textContent =
      data.name;

    temperature.textContent =
      `Temperature: ${data.main.temp}°C`;

    humidity.textContent =
      `Humidity: ${data.main.humidity}%`;

    windSpeed.textContent =
      `Wind Speed: ${data.wind.speed} m/s`;

    weatherCondition.textContent =
      `Condition: ${data.weather[0].main}`;

  }

  catch (error) {

    errorMessage.textContent =
      error.message;

  }

}

// FORM SUBMIT

form.addEventListener("submit", event => {

  event.preventDefault();

  const city =
    cityInput.value.trim();

  if (city !== "") {

    getWeather(city);

  }

});

// DEFAULT WEATHER

getWeather("Chennai");