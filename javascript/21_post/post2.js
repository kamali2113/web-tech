let myget = document.querySelectorAll("button")[0]
let mypost = document.querySelectorAll("button")[1]
let my1data = document.querySelectorAll("button")[2]
let myput = document.querySelectorAll("button")[3]
let mydelete = document.querySelectorAll("button")[4]
let mysec = document.querySelectorAll("section")[0]

let obj={
    name:"kamali"
}
myget.addEventListener("click",async()=>{
    mysec.innerHTML=""

    let myRes = await fetch("https://69a689adfeb94223b31d546e.mockapi.io/Data")
    let data = await myRes.json()
    console.log(data);

    data.forEach((e) => {
        let myh5 = document.createElement("h5")
        myh5.innerHTML = e.name
        console.log(myh5);
        mysec.append(myh5)
    });
})

mypost.addEventListener("click",async()=>{
    let myRes = await fetch("https://69a689adfeb94223b31d546e.mockapi.io/Data",{method:"post",headers:{"Content-Type":"application/json"},
    body:JSON.stringify(obj)
})
let data = await myRes.json()
console.log(data);   
})


my1data.addEventListener("click",async()=>{
    mysec.innerHTML=""

    let myRes = await fetch("https://69a689adfeb94223b31d546e.mockapi.io/Data/51")
    let data = await myRes.json()
    console.log(data);

    let myh5 = document.createElement("h5")
    myh5.innerHTML = data.name

    mysec.append(myh5)
})


myput.addEventListener("click",async()=>{
    let myRes = await fetch("https://69a689adfeb94223b31d546e.mockapi.io/Data",{
        method: "put",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(obj)
    })
    let data = await myRes.json()
    console.log(data);
})


mydelete.addEventListener("click",async()=>{
    let myRes = await fetch("https://69a689adfeb94223b31d546e.mockapi.io/Data/50",{
        method: "Delete"
            
    })
    let data = myRes.json()
    console.log(data);
})