'use strict';
// Exercise 2: use a built-in module and reusable functions.
const path = require('path');
function describeFile(filePath) {
  return {
    directory: path.dirname(filePath),
    filename: path.basename(filePath),
    extension: path.extname(filePath)
  };
}
console.log(describeFile('/home/smriti/projects/notes.txt'));
