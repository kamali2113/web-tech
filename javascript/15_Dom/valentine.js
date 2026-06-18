let nobtn=document.querySelector(".no")
console.log(nobtn);

let left=60

nobtn.addEventListener("mouseover",()=>{
        left=left+5
    nobtn.style.left=`${left}%`
})