// const user = {
//   firstName: 'Иван',
//   secondName: 'Иванов',
// }

// const user = {
//   firstName: 'Иван',
//   secondName: 'Иванов',
//   fullName() {
//     return `${this.firstName} ${this.secondName}`;
//   }
// }

// const user = {
//   _name: 'Иван',

//   get name() {
//     console.log('get');
//     return this._name;
//   },

//   set name(value) {
//     console.log('set');
//     this._name = value;
//   }
// };

// const user = {
//   _name: 'Иван',

//   get name() {
//     return this._name;
//   },

//   set name(value) {
//     if (value.length < 4) {
//       console.error('Имя слишком короткое');
//       return;
//     }
//     this._name = value;
//   }
// };

// user.name = 'Вас'

// console.log(user);

// const user = {};

// Object.defineProperty(user, 'name', {
//   value: 'Иван',        // значение свойства
//   writable: true,       // можно ли менять: user.name = '...'
//   enumerable: true,     // видно ли в Object.keys / for...in
//   configurable: true    // можно ли удалить или переопределить настройку
// });

// const user = {
//   name: "Иван"
// };

// const handler = {
//   get: function (target, prop, receiver) {
//     return 'Чтение'
//   }
// }

// const handler = {
//   get: function (target, pro,) {
//     // console.log(target, prop);
//     return target[prop];
//   }
// }


// const handler = {
//   get: function (target, prop, receiver) {
//     if (!(prop in target)) {
//       console.error(`Не найден ключ ${prop}`)
//     }
//     return target[prop];
//   }
// }

// const proxy = new Proxy(user, handler);

// const handler = {
//   get(target, prop, receiver) {
//     // перехват чтения: obj.prop
//   },

//   set(target, prop, value, receiver) {
//     // перехват записи: obj.prop = value
//   },

//   has(target, prop) {
//     // перехват оператора: prop in obj
//   },

//   deleteProperty(target, prop) {
//     // перехват: delete obj.prop
//   },
// }