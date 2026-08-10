const reverseString = function(string) {

const stringtoArr = string

const stringArr = stringtoArr.split("")

let reversedString = stringArr.reverse()

return reversedString.join(" ")

// better version string.split("").reverse().join("")

};





// Do not edit below this line
module.exports = reverseString;
