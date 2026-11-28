const add = function(a,b) {
	return a + b
};

const subtract = function(a, b) {
	return a - b 
};
// not sure about the array here 
const sum = function(array){



array.reduce((acc, curr) => acc + curr
	
,0)};

const multiply = function(array) {
array.reduce((acc, curr) => acc * curr
	
,0)
};

const power = function(a, b) {
	return a ** b 
};

const factorial = function(n) {
	
  
    let startNum = 1;
    for (let i = 1; i <= n; i++) {
        startNum *= i;
    }
    return startNum;

};

// Do not edit below this line
module.exports = {
  add,
  subtract,
  sum,
  multiply,
  power,
  factorial
};
