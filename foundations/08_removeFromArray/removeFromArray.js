const removeFromArray = function(array, ...elementsTodelete) {


const newArray = array.filter( (element) =>  {
return element = !elementsTodelete.includes(element)})

 
return newArray


};

// Do not edit below this line
module.exports = removeFromArray;
