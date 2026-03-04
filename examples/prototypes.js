// const obj = { value: 1 };

// console.log(obj);

// const obj = { value: 1 };

// console.log(obj.toString());

// const arr = [];

// console.log(arr);

// console.dir(function () { })


// const animal = {
//     eats: true
// }

// const dog = {
//     barks: true,
// }

// Object.setPrototypeOf(dog, animal);

// console.log(dog);

// const animal = {
//     eats: true
// }

// const dog = Object.create(animal);

// dog.barks = true;

// console.log(dog);

// function Animal() {
//     // this = {}
//     // return this
// }

// function Animal(type = 'Animal') {
//     this.type = type;
//     this.eats = true;

//     this.getType = function () {
//         return this.type;
//     }
// }

// function Dog() {
//     this.barks = true;
// }

// Dog.prototype = new Animal();
// Dog.prototype.legs = 4;

// class Animal {
//     eats = true;

//     constructor(type = 'Animal') {
//         this.type = type;
//     }

//     getType() {
//         return this.type;
//     }
// }

// class Dog extends Animal {
//     barks = true;

//     constructor() {
//         super('Dog')
//     }
// }

// class Animal {
//     #secret = '123';
//     eats = true;

//     constructor(name = 'Animal') {
//         this.name = name;
//     }
// }