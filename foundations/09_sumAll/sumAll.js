const sumAll = function(arg1, arg2) {


// create array from arg 1 to arg 2 
//order them from smalest to largest 
// sum them together
//return the result 
const arrayRange = (arg1, arg2, step) =>
    Array.from(
    { length: (arg2 - arg1) / step + 1 },
    (value, index) => arg1 + index * step
    );


    let range = arrayRange(arg1, arg2, 1);

   let sortedRange =  range.sort(function(a, b){return a-b})//this function
   // checks if numbers ar sorted correctly even if 
   // there are nummbers like 100 and 40 otherwise it will 
   // see 100 and say its smaller than 40 because of the frst
   //  number 1 is less than 4 

let sum = 0;

for (let i = 0; i < sortedRange.length; i++) {
    sum += sortedRange[i];
}


return sum
};

// Do not edit below this line
module.exports = sumAll;
