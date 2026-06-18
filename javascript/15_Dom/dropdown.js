let sel=document.querySelector("select")

let storage=["tamilnadu","kerala","karnataka","andrapradesh","telugana","west-bengal","uttarpradesh","maharastra"]

storage.sort()

storage.forEach((e,i,arr)=>{
    let myoption =document.createElement("option")
    myoption.innerHTML=e
    myoption.value=e

    sel.append(myoption)
})

sel.addEventListener("input",()=>{
    console.log(sel.value);
})