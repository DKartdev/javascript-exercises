const removeFromArray = function(array, elementTodelete) {


const newArray = array.filter( (element) =>  {
return element != elementTodelete})

 
return newArray


};

// Do not edit below this line
module.exports = removeFromArray;
