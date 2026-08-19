const leapYears = function(year) {
let isALeapyear;

if( year % 400 == 0 && year % 100 == 0  ){
 return isALeapyear = true

}

if(  year % 4 == 0 && year % 100 == 0 ){
 return isALeapyear = false

}

if(year % 4 == 0 ){

return isALeapyear = true

}

if (year % 100 == 0 ){
 return isALeapyear = false
}
else{
    return isALeapyear = false
}

}
// Do not edit below this line
module.exports = leapYears;
