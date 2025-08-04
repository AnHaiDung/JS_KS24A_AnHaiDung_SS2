const greetingWithWeather = (name,weather) =>{
    if (weather === "sunny") {
        return `Chào ${name}! Hôm nay trời nắng tuyệt vời`;
    }else if(weather == "rainy") {
        return `Chào ${name}! Hôm nay trời mưa, hãy mang theo tôi`;
    }else{
        return `Chào ${name}! Hôm nay thời tiết không xác định`;
    }
}
console.log(greetingWithWeather("Nguyễn An","sunny"));