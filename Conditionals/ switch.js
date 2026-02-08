let age = 18;

switch (true) {
  case age >= 18:
    console.log("You are an adult");
    break;

  case age <= 3:
    console.log("you are toddler");
    break;

  case age >= 13 && age <= 19:
    console.log("you are teenager");
    break;

  default:
    console.log("you are Not an adult");
}
