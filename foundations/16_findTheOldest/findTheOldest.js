



const people = [
      {
        name: "Carly",
        yearOfBirth: 1942,
        yearOfDeath: 1970,
      },
      {
        name: "Ray",
        yearOfBirth: 1962,
        yearOfDeath: 2011,
      },
      {
        name: "Jane",
        yearOfBirth: 1912,
        yearOfDeath: 1941,
      },
    ]


 const result = arr.reduce((total, currVal, curentIndex) => 

    {
 
 if(!arr[curentIndex]){
 arr[curentIndex].age =  arr[curentIndex].yearOfDeath - arr[curentIndex].yearOfBirth

return total

 }}
 
 , {})

return result




    console.log(findTheOldest(people[0]))
//console.log(result)

//const sortedAge = result.sort()


// first to find the age is to death year - birth year
//then sort them by age
//return object where person is the oldest











// Do not edit below this line
module.exports = findTheOldest;
