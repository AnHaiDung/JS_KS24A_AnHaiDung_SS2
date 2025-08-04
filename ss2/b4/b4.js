const checkElement = (arr,index) =>{
    let count = 0;
    for(const value of arr){
        if (value === index) {
         count = 1;   
        }
    }
    if (count === 0) {
        console.log("false");
    }else{
        console.log("true");
    }
}
checkElement([1,2,3,4,5],3);