//*****************************19.02.26******************************/
// let text=document.querySelector("textarea")
// let btn=document.querySelector('button')

// btn.addEventListener("click",()=>{
//     let mySpeak=new SpeechSynthesisUtterance(text. value)

//     speechSynthesis.speak(mySpeak)
// })
//*******************20.02.26****************************************/

// let text=document.querySelector("textarea")
// let btn=document.querySelector('button')
// let myselect = document.querySelector("select") 

// let allVoices=null

// speechSynthesis.addEventListener("voiceschanged",()=>{
//     //  console.log(speechSynthesis.getVoices());
//      let allVoices=speechSynthesis.getVoices()

// })
// btn.addEventListener("click",()=>{
//     // console.log(speechSynthesis.getVoices());

//     // let allVoices = speechSynthesis.getVoices()


//     let mySpeak=new SpeechSynthesisUtterance(text. value)
//     // mySpeak.voice=allVoices[2]
    
//     speechSynthesis.speak(mySpeak)

// })

let text=document.querySelector("textarea")
let btn=document.querySelector('button')
let myselect = document.querySelector("select") 

let allVoices=null

speechSynthesis.addEventListener("voiceschanged",()=>{
     allVoices=speechSynthesis.getVoices()
     console.log(allVoices);

     allVoices.forEach((e,i,arr)=>{
        let myOption = document.createElement("option")
        myOption.innerHTML=e.name
        myOption.value=e.name

        myselect.append(myOption)

     })

})
btn.addEventListener("click",()=>{
    // console.log(myselect.value);

    let mySpeak=new SpeechSynthesisUtterance(text.value)

    let oneVoice = allVoices.find((e)=>{
        if(e.name==myselect.value){
            return e
        }
    })
    console.log(oneVoice);
    mySpeak.voice=oneVoice

    speechSynthesis.speak(mySpeak)
})