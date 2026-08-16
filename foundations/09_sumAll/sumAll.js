const sumAll = function(arg1, arg2) {

let range;
let arrayRange;

if (arg1 < arg2){
arrayRange = (arg1, arg2, step) =>
Array.from(
{ length: (arg2 - arg1) / step + 1 },
(value, index) => arg1 + index * step
);
range = arrayRange(arg1, arg2, 1);
}

else if (arg1 > arg2){
arrayRange = (arg1, arg2, step) =>
Array.from(
{ length: (arg1 - arg2) / step + 1 },
(value, index) => arg2 + index * step
);
range = arrayRange(arg1, arg2, 1);   
}

if (arg1  < 0 || arg2 < 0 ){
return range = "ERROR"

} 
if(!Number.isInteger(arg1) || !Number.isInteger(arg2) )  {
return range = "ERROR"
}

else{

let sortedRange =  range.sort(function(a, b){return a-b})  
let sum = 0;

for (let i = 0; i < sortedRange.length; i++) {
sum += sortedRange[i];
}

return sum
}

};



 //let range = arrayRange(arg1, arg2, 1);

    // sasorto ar if condition 

   // if (arg1 > arg2){
   //
//
//}

   //let sortedRange =  range.sort(function(a, b){return a-b})//this function
   // checks if numbers ar sorted correctly even if 
   // there are nummbers like 100 and 40 otherwise it will 
   // see 100 and say its smaller than 40 because of the frst
   //  number 1 is less than 4 



// Do not edit below this line
module.exports = sumAll;
