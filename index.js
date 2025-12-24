const city = {
  name: "My city",
  population: 8000000,
};

city.name = "Dzerzhinsk";
city.country = "RUSSIA";
delete city.population;

console.log(city);
