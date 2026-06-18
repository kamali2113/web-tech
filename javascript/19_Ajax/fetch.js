let main = document.querySelectorAll("main")[0]

// let myfetch = fetch('https://fakestoreapi.com/products')

// myfetch.then((res)=>{
//     console.log(res);
//     let data = res.json()

//     data.then((e)=>{
//         console.log(e);

//     })
// })

async function anyName(){
    let res = await fetch ('https://fakestoreapi.com/products')
    let data = await res.json()
    console.log(data);

    data.forEach((e)=>{
        console.log(e);

        let myh3 = document.createElement("h3")
        myh3.innerHTML = e.title

        let myimg = document.createElement("img")
        myimg.innerHTML = e.image
        myimg.src = e.image

        let myprice = document.createElement("h2")
        myprice.innerHTML = `price : ${e.price}`

        console.log(myh3);
        let rt = document.createElement("h2")
        rt.innerHTML = `rating : ${e.rating.rate}`
        
        let mybtn = document.createElement("button")
        mybtn.innerHTML = "add to cart"

        let mydiv = document.createElement("div")
        mydiv.append(myh3,myimg,myprice,rt,mybtn)
        main.append(mydiv)
    })
}
anyName()