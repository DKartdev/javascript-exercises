const convertToCelsius = function(degrees){

const result = (degrees - 32) * 5/9

if (result % 1 === 0){
  return result
}
else{
const final = result.toFixed(1)

return parseFloat(final)
}};

const convertToFahrenheit = function(degrees){

const result = (degrees * (9/5)) + 32

if (result % 1 === 0){
  return result
}
else{
const final = result.toFixed(1)

return parseFloat(final)

}};



// Do not edit below this line
module.exports = {
  convertToCelsius,
  convertToFahrenheit
};
