import { useEffect, useState } from "react";

import { fetchWeather } from "../api/weatherApi";

import "./Pages.css";

function MyCity() {

  const [weather,setWeather] = useState(null);

  useEffect(()=>{

    async function loadWeather(){

      const data = await fetchWeather();

      setWeather(data);

    }

    loadWeather();

  },[]);

  return (

    <div className="page">

      <h1>Моє місто — Вінниця</h1>

      <p>

        Вінниця — одне з найкомфортніших міст України.
        Відоме своїми фонтанами, парками та сучасною інфраструктурою.

      </p>

      <h2>Погода</h2>

      {weather ? (

        <div className="weather">

          <p>
            Температура: {weather.temperature}
          </p>

          <p>
            Вітер: {weather.wind}
          </p>

          <p>
            Опис: {weather.description}
          </p>

        </div>

      ) : (

        <p>Завантаження...</p>

      )}

    </div>

  );
}

export default MyCity;