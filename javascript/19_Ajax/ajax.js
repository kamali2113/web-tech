
// let data = fetch()

// data.then((e)=>{
//     console.log("am from then");
//     console.log(e);
// }).catch((e)=>{
//     console.log("am from catch");
//     console.log(e);
// })

//********************************************************* */
// async function abc() {
//     try {
//         let myfetch =await fetch()
        
//     } catch (error) {
//         console.log(error)
//     }
// }

// abc()

// ========================================

// let myresp = fetch("https://api.escuelajs.co/api/v1/products")

// console.log(myresp)
// myresp.then((res)=>{
//     console.log(res)
//     let data = res.json()
//     data.then((e)=>{
//         console.log(e)
//     })
// })
// =========================================
// async function abc() {
//     try {
//        let res =await fetch("https://api.escuelajs.co/api/v1/products") 
//        let data =await res.json()

//        console.log(res)
//        console.log(data)
//     } catch (error) {
//         console.log(error)
//     }
// }

// abc()
// ===========================================

// let fake = fetch('https://fakestoreapi.com/products')

// fake.then((res)=>{
//     console.log(res)
//     let data = res.json()
//     console.log(data)
//     data.then((res)=>{
//         console.log(res)
//         // let a = JSON.stringify(res)
//         // console.log(a)
//     })
// })

// =============================================

let selec = document.querySelector("select")
let res = null
let data = null
async function avc() {
    res = await fetch('https://fakestoreapi.com/products')
    console.log(res)
    data = await res.json()
    console.log(data)

    data.map((e,i,arr)=>{
        let myop = document.createElement("option")
        myop.innerHTML =e.title
        selec.append(myop)
    })

}
avc()

