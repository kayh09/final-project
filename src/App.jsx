import { useState, useEffect } from "react";
import coaster1 from "./assets/coaster1.png";
import coaster2 from "./assets/coaster2.png";
import coaster3 from "./assets/coaster3.png";

import carousel from "./assets/carousel.png";
import kidDrop from "./assets/kid_drop.png";
import train from "./assets/train.png";
import boat from "./assets/boat.png";
import teacup from "./assets/teacup.png";
import caterpillarCoaster from "./assets/caterpillar_coaster.png";
import carDrive from "./assets/car_drive.png";
import highFlyer from "./assets/high_flyer.png";
import quickSpin from "./assets/quick_spin.png";
import pirateShip from "./assets/pirate_ship.png";
import logDrop from "./assets/log_drop.png";
import dogChase from "./assets/dog_chase.png";
import upsideDownSwing from "./assets/upside_down_swing.png";
import bigDrop from "./assets/big_drop.png";
import racerChasers from "./assets/racer_chasers.png";
import loopyLoop from "./assets/loopy_loop.png";
import villainFight from "./assets/villain_fight.png";
import veryHighSpin from "./assets/very_high_spin.png";
import dinosaurCoaster from "./assets/dinosaur_coaster.png";
import standDrop from "./assets/stand_drop.png";

import pizza from "./assets/pizza.png";
import burger from "./assets/burger.png";
import pasta from "./assets/pasta.png";
import salad from "./assets/salad.png";
import tacos from "./assets/tacos.png";
import soup from "./assets/soup.png";
import burrito from "./assets/burrito.png";
import ramen from "./assets/ramen.png";
import stirFry from "./assets/stir_fry.png";
import curry from "./assets/curry.png";
import lasagna from "./assets/lasagna.png";
import gyro from "./assets/gyro.png";
import chocoCoveredStrawberry from "./assets/choco_covered_strawberry.png";
import cremeCaramel from "./assets/creme_caramel.png";
import applePie from "./assets/apple_pie.png";
import cheesecake from "./assets/cheesecake.png";
import carrotCake from "./assets/carrot_cake.png";
import frenchMacarons from "./assets/french_macarons.png";
import brownies from "./assets/brownies.png";
import iceCreamSundae from "./assets/ice_cream_sundae.png";

function getWeatherCondition(code) {
  if (code === 0) {
    return "Sunny";
  } else if (code === 1 || code === 2) {
    return "Partly Cloudy";
  } else if (code === 3) {
    return "Cloudy";
  } else if (code === 45 || code === 48) {
    return "Foggy";
  } else if (code >= 51 && code <= 67) {
    return "Rainy";
  } else if (code >= 80 && code <= 82) {
    return "Rain Showers";
  } else if (code >= 95 && code <= 99) {
    return "Thunderstorm";
  } else {
    return "Weather Unavailable";
  }
}

const rides = [
  { name: "Carousel", thrill: 1, image: carousel },
  { name: "Kid Drop", thrill: 1, image: kidDrop },
  { name: "Train", thrill: 1, image: train },
  { name: "Boat", thrill: 1, image: boat },
  { name: "Teacup", thrill: 1, image: teacup },
  { name: "Caterpillar Coaster", thrill: 1, image: caterpillarCoaster },

  { name: "Car Drive", thrill: 2, image: carDrive },
  { name: "High Flyer", thrill: 2, image: highFlyer },
  { name: "Quick Spin", thrill: 2, image: quickSpin },
  { name: "Pirate Ship", thrill: 2, image: pirateShip },
  { name: "Log Drop", thrill: 2, image: logDrop },
  { name: "Dog Chase", thrill: 2, image: dogChase },

  { name: "Upside Down Swing", thrill: 3, image: upsideDownSwing },
  { name: "Big Drop", thrill: 3, image: bigDrop },
  { name: "Racer Chasers", thrill: 3, image: racerChasers },
  { name: "Loopy Loop", thrill: 3, image: loopyLoop },
  { name: "Villain Fight", thrill: 3, image: villainFight },
  { name: "Very High Spin", thrill: 3, image: veryHighSpin },
  { name: "Dinosaur Coaster", thrill: 3, image: dinosaurCoaster },
  { name: "Stand Drop", thrill: 3, image: standDrop },
];

const mainFoods = [
  { name: "Pizza", image: pizza },
  { name: "Burger", image: burger },
  { name: "Pasta", image: pasta },
  { name: "Salad", image: salad },
  { name: "Tacos", image: tacos },
  { name: "Soup", image: soup },
  { name: "Burrito", image: burrito },
  { name: "Ramen", image: ramen },
  { name: "Stir-Fry", image: stirFry },
  { name: "Curry", image: curry },
  { name: "Lasagna", image: lasagna },
  { name: "Gyro", image: gyro },
];

const dessertFoods = [
  { name: "Choco Covered Strawberry", image: chocoCoveredStrawberry },
  { name: "Creme Caramel", image: cremeCaramel },
  { name: "Apple Pie", image: applePie },
  { name: "Cheesecake", image: cheesecake },
  { name: "Carrot cake", image: carrotCake },
  { name: "French Macarons", image: frenchMacarons },
  { name: "Brownies", image: brownies },
  { name: "ice-cream Sundae", image: iceCreamSundae },
];

function App() {
  const [temperature, setTemperature] = useState(null);
  const [weatherLoading, setWeatherLoading] = useState(true);
  const [weatherCondition, setWeatherCondition] = useState("");
  const [page, setPage] = useState("home");
  const [ticketCount, setTicketCount] = useState(0);
  const [thrillFilter, setThrillFilter] = useState("all");
  const ticketPrice = 50;
  const totalCost = ticketCount * ticketPrice;
let filteredRides = rides;

  if (thrillFilter !== "all") {
  filteredRides = rides.filter((ride) => {
    return ride.thrill === Number(thrillFilter);
  });
}

  useEffect(() => {
  fetch(
    "https://api.open-meteo.com/v1/forecast?latitude=25.7617&longitude=-80.1918&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,wind_speed_10m,weather_code&temperature_unit=fahrenheit&wind_speed_unit=mph&precipitation_unit=inch"
  )
    .then((response) => response.json())
      .then((data) => {
        setTemperature(data.current.temperature_2m);
        setWeatherCondition(getWeatherCondition(data.current.weather_code));
        setWeatherLoading(false);
      });
    }, []);

  return (
    <div className="app">
      <header className="site-header">
        <div className="site-header-inner">
          <h1 className="home-title" onClick={() => setPage("home")}>☺ HAPPYLAND ☺</h1>
          <p className="tagline">"The Happiest Place Ever"</p>
        </div>
      </header>


      <nav className="main-nav">
        <div className="main-nav-inner">
          <a href="#" onClick={() => setPage("tickets")}>Tickets</a>
          <a href="#" onClick={() => setPage("rides")}>Rides</a>
          <a href="#" onClick={() => setPage("food")}>Food</a>
        </div>
      </nav>

<main>
  {page === "home" && (
    <>
      <section className="hero">
        <div className="hero-images">
          <div className="image-card">
            <img src={coaster1} alt="Dragon roller coaster" />
          </div>

          <div className="image-card">
            <img src={coaster2} alt="Loop roller coaster" />
          </div>

          <div className="image-card">
            <img src={coaster3} alt="Green roller coaster" />
          </div>
        </div>

        <h2>
          HappyLand was built in 19999 to be the first theme park in Miami and
          its the best one ever!
        </h2>
      </section>

      <div className="bottom-section">
        <section className="weather-box">
          <h3>Weather</h3>

          {weatherLoading ? (
            <p>Loading...</p>
          ) : (
            <>
              <p>Miami: {temperature}°F</p>
              <p>{weatherCondition}</p>
            </>
          )}
        </section>

        <section className="info-box">
          <h3>"See You At HappyLand"</h3>
          <p>Address: 123 Main Street Miami Florida 33123</p>
        </section>
      </div>
    </>
  )}

{page === "tickets" && (
  <section className="tickets-page">
    <h2>Tickets</h2>

    <div className="ticket-row">
      <label htmlFor="ticketAmount">Ticket $50</label>

      <select
        id="ticketAmount"
        value={ticketCount}
        onChange={(event) => setTicketCount(Number(event.target.value))}
      >
        <option value={0}>0</option>
        <option value={1}>1</option>
        <option value={2}>2</option>
        <option value={3}>3</option>
        <option value={4}>4</option>
        <option value={5}>5</option>
        <option value={6}>6</option>
        <option value={7}>7</option>
        <option value={8}>8</option>
        <option value={9}>9</option>
        <option value={10}>10</option>
      </select>
    </div>

    <div className="ticket-totals">
      <div>
        <p>Total People</p>
        <div className="total-box">{ticketCount}</div>
      </div>

      <div>
        <p>Total Cost</p>
        <div className="total-box">${ticketCount * 50}</div>
      </div>
    </div>

    <div className="pay-section">
      <h3>PAY HERE</h3>
      <label htmlFor="cardNumber">CREDIT CARD NUMBER</label>
      <input
        id="cardNumber"
        type="text"
      />

      <button onClick={() => alert("Hope you have a great time at HappyLand!")}>
        PAY
      </button>
    </div>
  </section>
)}

{page === "rides" && (
  <section className="rides-page">
    <h2>HAPPYLAND</h2>

    <div className="filter-row">
      <label htmlFor="thrillFilter">Filter by Thrill</label>

      <select
        id="thrillFilter"
        value={thrillFilter}
        onChange={(event) => setThrillFilter(event.target.value)}
      >
        <option value="all">all</option>
        <option value="1">1</option>
        <option value="2">2</option>
        <option value="3">3</option>
      </select>
    </div>

    <div className="rides-grid">
      {filteredRides.map((ride) => (
        <div className="ride-card" key={ride.name}>
          <img src={ride.image} alt={ride.name} />
          <p>{ride.name} Thrill {ride.thrill}</p>
        </div>
      ))}
    </div>
  </section>
)}

{page === "food" && (
  <section className="food-page">
    <h2>FOOD</h2>

    <h3>Happy Restaurant</h3>

    <div className="food-grid">
      {mainFoods.map((food) => (
        <div className="food-card" key={food.name}>
          <img src={food.image} alt={food.name} />
          <p>{food.name}</p>
        </div>
      ))}
    </div>

    <h3>Happy Treats</h3>

    <div className="food-grid dessert-grid">
      {dessertFoods.map((food) => (
        <div className="food-card" key={food.name}>
          <img src={food.image} alt={food.name} />
          <p>{food.name}</p>
        </div>
      ))}
    </div>
  </section>
)}

</main>

      <footer className="site-footer">
        <div className="site-footer-inner">
          <p>HappyLand™</p>
          <p>©1999</p>
        </div>
      </footer>
    </div>
  );
}

export default App;