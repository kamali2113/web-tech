// let mypromise=new Promise((res,rej)=>{
//     res()    //------------------------------------fulfilled
//     // rej()       //-------------------------------------rejected
// })
// console.log(mypromise);

// let mypromise=new Promise((res,rej)=>{
//     // res("success")
//     rej("failure")
// })
// mypromise.then((k)=>{                                //res() only "then" property execute and also not execute in pending stage
//     console.log("iam from then");               
//     console.log(k);                                  // to print msg from res() 

// }).catch((a)=>{
//     console.log("iam from catch");                  // catch is to use handle rej() and also not execute in pending stage
//     console.log(a);

// }).finally(()=>{
//     console.log("iam from finally");                 // finally execute both res() and rej() and also not execute in pending stage
// })

let proposal = new Promise((res,rej)=>{
    console.log("will you marry me ?");

    let luck = Math.floor(Math.random()*2)
    console.log(luck);

    if(luck){
        res("he will get chocolate")
    }else{
        rej("he will get tears")
    }
})
// proposal.then((a)=>{
//     console.log(a);
// }).catch((e)=>{
//     console.log(e);
// }).finally(()=>{
//     console.log("friends party");
// })




// async function abc() {
//     let res = await proposal           // await is only work along with async 
//     console.log(res);
// }
// abc()

async function abc() {
    try{
        let res = await proposal
        console.log(res);
    }catch(e){
        console.log(e);
    }
}
abc()