'use strict';
// Exercise 1: read command-line arguments and environment variables.
const [name = 'Student', ...topics] = process.argv.slice(2);
const port = process.env.PORT || 3000;
console.log(`Hello, ${name}!`);
console.log('Topics:', topics.length ? topics.join(', ') : 'Node.js basics');
console.log('Configured port:', port);
