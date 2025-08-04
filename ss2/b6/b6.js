const checkEndString = (str,index) =>{
    let count = 0;
    if (str.endsWith(index)) {
        count = 1;
    }
    if (count === 0) {
        console.log("false");
    }else{
        console.log("true");
    }
}
checkEndString("Hello,World!", "Hello");
checkEndString("Hi there!", "there!");