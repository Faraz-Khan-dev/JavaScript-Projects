const apiKey= "7a822b43e29338ae5911202e95b77d87"   // openweatherMap website se li hai key

const weatherDataEl=document.getElementById("weather-data")
const cityInputEl=document.getElementById("city-input")




const formEl=document.querySelector("form")

formEl.addEventListener("submit",(event)=>{
    event.preventDefault()    // jub hum submit button per click karenge to form me automatically page refresh hota hai to iski waja se refresh nahi hoga
    const cityValue = cityInputEl.value
    getWeatherData(cityValue)
})


async function getWeatherData(cityValue){
    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityValue}&appid=${apiKey}&units=metric`) // ? query k lye use hota hai for more details    10 projects   video  1:21:00
        if(!response.ok){
            throw new Error("Network Response was not OK")
        }

        const data = await response.json()   // ye hamare response ko json me tabdeel krdega aur ye zaroori hai

        // console.log(data);    // agr browser me kisi city ka name lika aur get weather per click kare to hamare paas waha bohut sare values ayengi usme cod ki value agr 200 hai to matlab response ok hai agr 404 hai to mtlab response nahi aya
        
         const temperature = Math.round(data.main.temp)
         
         const description = data.weather[0].description

         const icon = data.weather[0].icon

         const details = [
            `Feels like: ${Math.round(data.main.feels_like)}°C`,
            `Humidity: ${data.main.humidity}%`,
            `Wind Speed: ${data.wind.speed}m/s`,
                ]

            weatherDataEl.querySelector(".icon").innerHTML = `<img src="http://openweathermap.org/img/wn/${icon}.png" alt="Weather Icon">`    // html me icon ki class weather-data ki class k andar hai
            weatherDataEl.querySelector(".temperature").innerHTML = `${temperature}°C`    // innerHTML or textContent

            weatherDataEl.querySelector(".description").innerText = description
            weatherDataEl.querySelector(".details").innerHTML = details.map((detail)=> `<div>${detail}</div>`).join("")  // .join k ilawa browser me 3eeno divs k drmyan , deikhega isliye 
            


        } catch (error) {
            // if(cityValue == ""){
            //     weatherDataEl.querySelector(".icon").innerHTML = ""    
            // weatherDataEl.querySelector(".temperature").innerHTML = ""    

            // weatherDataEl.querySelector(".description").innerText = "Error,write the city name"
            

            // weatherDataEl.querySelector(".details").innerHTML = "" 
            // }
            // else{
             weatherDataEl.querySelector(".icon").innerHTML = ""    
            weatherDataEl.querySelector(".temperature").innerHTML = ""    

            weatherDataEl.querySelector(".description").innerText = "An error happened, please try again later"
            

            weatherDataEl.querySelector(".details").innerHTML = ""
            // } 
    }
}