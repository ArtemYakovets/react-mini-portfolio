export async function fetchWeather() {

  const response = await fetch(

    "https://goweather.herokuapp.com/weather/Vinnytsia"

  );

  const data = await response.json();

  return data;

}