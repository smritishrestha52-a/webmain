'use strict';
// Exercise 4: read a JSON file asynchronously with error handling.
const fs = require('fs').promises;
const path = require('path');
async function readStudentData() {
  try {
    const file = path.join(__dirname, '..', 'data', 'students.json');
    const text = await fs.readFile(file, 'utf8');
    const data = JSON.parse(text);
    console.log('Student data:', data);
  } catch (error) {
    console.error('Could not read student data:', error.message);
  }
}
readStudentData();
