const pet = {
  name: "Lessi",
  age: 8,
};
console.table(pet);

pet.breed = "labrador";
delete pet.age;
pet.name = "Bella";
console.dir(pet);

let number = 1;
number = 9;
const parametr = "age";
console.log(number, parametr);

const name = "lora";
const age = 3;
const dog = {
  name,
  age,
};
console.log(dog);
