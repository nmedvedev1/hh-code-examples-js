// console.log(this)

// function boo() {
//     console.log(this);
// }

// boo();


// const user = {
//     userName: "Иван",
//     print() {
//         console.log(this);
//     }
// }

// const user = {
//     userName: "Иван",
//     print() {
//         function printThis() {
//             console.log(this);
//         }

//         printThis();
//     }
// }


// const user = {
//     userName: "Иван",
//     print() {
//         const printThis = () => {
//             console.log(this);
//         }

//         printThis();
//     }
// }

// const user = {
//     userName: "Иван",
//     print() {
//         console.log(this);
//         return this.userName;
//     }
// }

// user.print("Никита");
// const bindPrint = user.print.bind(user, 'Никита')
// user.print.call(user, 'Никита')
// user.print.apply(user, ['Никита'])

// const user = {
//     name: 'Alex',
//     greet() {
//         console.log(`Привет, ${this.name}`);
//     }
// };

// setTimeout(user.greet, 500);

// func = user.greet
// wait 500 ms
// func()

