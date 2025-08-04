
const sum = (arr)=> {
    let sum =0;
    for(const value of arr){
       if (value % 2===0) {
        sum += value;
      }
    }
    return sum;
}
const arr = [1,2,3,4,5,6];
console.log(sum(arr));