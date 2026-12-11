'use strict';
// Exercise 3: demonstrate synchronous code, nextTick, promises and timers.
console.log('A: synchronous');
setTimeout(() => console.log('B: timer'), 0);
Promise.resolve().then(() => console.log('C: promise microtask'));
process.nextTick(() => console.log('D: nextTick'));
console.log('E: synchronous');
// Expected order in a CommonJS entry script: A, E, D, C, B.
