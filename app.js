const inputBox = document.querySelector(".input-box");
const searchBtn = document.getElementById("searchbtn");
const weather_image = document.querySelector(".weather-image");
const temperature = document.querySelector(".temperature");
const description = document.querySelector(".description");
const humidity = document.getElementById("humidity");
const wind_speed = document.getElementById("wind-speed");
const location_not_found = document.querySelector(".location-not-found");
const weather_body = document.querySelector(".weather-body");

 async function checkWeather(city) {
        const api_key = "be61f9324749cdfcc81bfa1ac855e6a9"
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}`;

      const weather_data = await  fetch(`${url}`).then(response => response.json());

   if(weather_data.cod === "404") {
        location_not_found.style.display = "flex";
        weather_body.style.display = "none";
        console.log("error");
        return;
   }
        location_not_found.style.display = "none";
       weather_body.style.display = "flex"
      temperature.innerHTML = Math.round(weather_data.main.temp - 273.15) + "°C";
        description.innerHTML = weather_data.weather[0].description;
        humidity.innerHTML = weather_data.main.humidity + "%";
        wind_speed.innerHTML = weather_data.wind.speed + " km/h";




     
    switch (weather_data.weather[0].main.toLowerCase()) {
    case 'clouds':
        weather_image.src = "cloud.png";
        break;
    case 'clear':
        weather_image.src = "clear.png";
        break;
    case 'rain':
        weather_image.src = "rain.png";
        break;
    case 'snow':
        weather_image.src = "snow.png";
        break;
    case 'mist':
        weather_image.src = "mist.png";
        break;

            
    }

    }
searchBtn.addEventListener("click", () => {
    checkWeather(inputBox.value);
}) 
