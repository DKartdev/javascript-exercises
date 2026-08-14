const removeFromArray = function(array, elementsTodelete) {


const newArray = array.filter( (element) =>  {
return element != elementsTodelete})

 
return newArray


};

// Do not edit below this line
module.exports = removeFromArray;
