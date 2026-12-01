
const books = [
  {
    title: 'Book',
    author: 'Name'
  },
  {
    title: 'Book2',
    author: 'Name2'
  }
]




const getTheTitles = function(arr) { 
    

const bookArr =  arr.reduce((total, currVal) => 

  [currVal.title] ,[])


return bookArr
}


console.log(getTheTitles(books))

// Do not edit below this line
module.exports = getTheTitles;
