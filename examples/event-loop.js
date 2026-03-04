// console.log(1);

// setTimeout(() => console.log(2), 0);

// console.log(3);



// setTimeout(() => console.log('timeout'), 0);

// new Promise((resolve) => resolve())
//     .then(() => console.log('promise'));

// console.log('end');




// console.log('start');

// setTimeout(() => console.log('timeout'), 0);

// Promise.resolve().then(() => {
//     console.log('promise');
// });

// console.log('end');




// console.log('start');

// setTimeout(() => console.log('timeout1'), 0);

// Promise.resolve().then(() => {
//     console.log('promise');
//     queueMicrotask(() => console.log('microtask'));
//     setTimeout(() => console.log('timeout2'), 0);
// });

// queueMicrotask(() => console.log('microtask2'));

// console.log('end');