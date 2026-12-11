'use strict';
console.log('Hello from Node.js!');
console.log('Arguments:', process.argv.slice(2));
console.log('Port:', process.env.PORT || 3000);
console.log('Node version:', process.version);
console.log('Platform:', process.platform);
console.log('Current folder:', process.cwd());
