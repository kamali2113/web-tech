let myinput = document.querySelector("input")
let mybtn = document.querySelector("button")
let myoutput = document.querySelector("#output")

mybtn.addEventListener("click",async ()=> {
    let mykey = "ba3b6d622ab0ab765c9d898d6e6ee6ca"
    let myfetch =await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${myinput.value}&appid=${mykey}`)
    let mydata =await myfetch.json()

    let myh3 = document.createElement("h3")
    myh3.innerHTML = `temparature : ${Math.floor(mydata.main.temp-273)}°C`

    let cityname = document.createElement("h3")
    cityname.innerHTML = `City Name : ${mydata.name}`

    let mywether = document.createElement("h3")
    mywether.innerHTML = `Climate : ${mydata.weather[0].main}`

    let windSpeed = document.createElement("h3")
    windSpeed.innerHTML = `Wind Speed : ${mydata.wind.speed} km/hr`
    myoutput.append(myh3,cityname,mywether,windSpeed)

    console.log(myfetch)
    console.log(mydata)
})

