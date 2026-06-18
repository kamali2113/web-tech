let input=document.querySelector("input")
let btn=document.getElementsByTagName("button")[0]
let list=document.getElementsByTagName("ol")[0]

btn.addEventListener("click",()=>{
        // console.log(input.value);

    // list.innerHTML=`<li> ${input} </h1>`

    let myli=document.createElement("li")
    myli.textContent=input.value
    list.append(myli)

    let delbtn=document.createElement("button")
    delbtn.innerHTML="deleted"

    myli.append(delbtn)

    delbtn.addEventListener("dblclick",()=>{
        // myli.remove()
        myli.style.textDecoration="line-through"
    })


    input.value=""
})
