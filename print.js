// 2. Print the numbers 1 through 10 in the  console.
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

for (let i = 1; i <= 10; i++) {
  console.log(i);
}
rl.close();
