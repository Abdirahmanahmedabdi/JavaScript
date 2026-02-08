class Animal {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  speak() {
    console.log(`${this.name} makes a sound`);
  }
}

class Animal {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  speak() {
    console.log(`${this.name} makes a sound`);
  }
}

class Dog extends Animal {
  constructor(name, age, breed) {
    super(name, age); // call parent constructor
    this.breed = breed; // child-specific data
  }

  speak() {
    console.log(`${this.name} barks`);
  }
}

const dog = new Dog("Buddy", 3, "Labrador");

console.log(dog.name);    // Buddy (inherited)
console.log(dog.age);     // 3 (inherited)
console.log(dog.breed);   // Labrador (own property)

dog.speak(); // Buddy barks



// const dog = new Dog("Buddy", 3, "Labrador");

// console.log(dog.name); // Buddy (inherited)
// console.log(dog.age); // 3 (inherited)
// console.log(dog.breed); // Labrador (own property)

// dog.speak(); // Buddy barks
