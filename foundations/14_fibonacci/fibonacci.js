
//let numbers = [1, 1]  if i leave this array as global it will grow every time i cal  it but if its in function 
//it grows only when i cann the functions


const fibonacci = function(num) {

let numbers = [1, 1]


 for (i = 1; i < num-1; i++){
 
numbers.push(numbers[numbers.length -2] + numbers[numbers.length -1])
    

 }


const result = numbers[num -1]
 
    
console.log(numbers)

  return result
};

console.log(fibonacci(4))


// Do not edit below this line
module.exports = fibonacci;
