let myget = document.querySelectorAll("button")[0]
let mypost = document.querySelectorAll("button")[1]
let mysec = document.querySelector("section")

let obj = {
    name: "get",
    email: "get@gmail.com",
    password : 1234,
    avatar: "https://i.imgur.com/LDOO4Qs.jpg"
}
myget.addEventListener("click",async()=>{
    mysec.innerHTML = ""
    // console.log("am get");
    let myRes = await fetch(`https://api.escuelajs.co/api/v1/users`)
    let data = await myRes.json();
    console.log(data);

    data.forEach((e)=>{
        let myimg = document.createElement("img")
        myimg.src = e.avatar;
        let myh1 = document.createElement("h1")
        myh1.innerHTML = e.name
        console.log(myh1);
        mysec.append(myh1,myimg)
    })
})

mypost.addEventListener("click",async()=>{
    console.log("am post");
    let Res = await fetch(`https://api.escuelajs.co/api/v1/users`, {
        method: "post",
        headers: {"content-Type": "application|json"},
        body: JSON.stringify(obj)
    })
    console.log(Res);
})

