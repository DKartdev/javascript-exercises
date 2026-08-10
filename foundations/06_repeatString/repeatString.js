 function repeatString(string, num) {
     let res = "";    
          
     if (num < 0  ){
        res = "ERROR"
           
         }
else (num >= 0)
 for(let i = 0; i < num; i++){
        
res = res + string//res += string better way to write it 
}  
               
   return  res        
};



// Do not edit below this line
module.exports = repeatString;
