// function names() {
//   console.log("Murad");
//   console.log("Abdi");
//   console.log("Ali");
//   console.log("Med");
//   console.log("Ahmed");
//   console.log("Omar");
//   console.log("Hassan");
//   console.log("Pedri");
  
    
// }

//  names();

// function* names() {
//   yield "Murad";
//   yield "Abdi";
//   yield "Ali";
//   yield "Med";
//   yield "Ahmed";
//   yield "Omar";
//   yield "Hassan";
//   yield "Pedri";
// }

// // Using the generator
// const gen = names();

// console.log(gen.next().value);
// console.log(gen.next().value);
// console.log(gen.next().value);
// console.log(gen.next().value);
// console.log(gen.next().value);
// console.log(gen.next().value);
// console.log(gen.next().value);
// console.log(gen.next().value);


function* names() {
  yield "Murad";
  yield "Abdi";
  yield "Ali";
  yield "Med";
  yield "Ahmed";
  yield "Omar";
  yield "Hassan";
  yield "Pedri";
}

const gen = names();

console.log(gen.next().value); // Murad
console.log(gen.next().value); // Abdi
console.log(gen.next().value); // Ali
console.log(gen.next().value); // Med
console.log(gen.next().value); // Ahmed
console.log(gen.next().value); // Omar
console.log(gen.next().value); // Hassan
console.log(gen.next().value); // Pedri

function* names() {
  yield "Murad";
  yield "Abdi";
  yield "Ali";
  yield "Med";
  yield "Ahmed";
  yield "Omar";
  yield "Hassan";
  yield "Pedri";
}

// sleep helper (4 seconds)
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function runGenerator() {
  const gen = names();

  console.log(gen.next().value);
  await sleep(4000);

  console.log(gen.next().value);
  await sleep(4000);

  console.log(gen.next().value);
  await sleep(4000);

  console.log(gen.next().value);
  await sleep(4000);

  console.log(gen.next().value);
  await sleep(4000);

  console.log(gen.next().value);
  await sleep(4000);

  console.log(gen.next().value);
  await sleep(4000);

  console.log(gen.next().value);
}

runGenerator();
