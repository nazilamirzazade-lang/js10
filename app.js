function printPositives(numbers){
    numbers.forEach(function(number){
        if(number > 0 ){
            console.log(number);
            
        }
    })
}
printPositives([2,3,-2,0,-1])