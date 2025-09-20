// 1. Ask the user to enter two numbers using prompt() and display their sum
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});


rl.question('Enter the first number: ', (input1) => {
  rl.question('Enter the second number: ', (input2) => {
    const num1 = Number(input1);
    const num2 = Number(input2);
    const sum = num1 + num2;
    console.log(`The sum of ${num1} and ${num2} is ${sum}`);
  
    
    rl.close();
  });  
});

