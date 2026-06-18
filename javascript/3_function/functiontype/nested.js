let z=1000;

function parent(){
    console.log('iam from parent');
    // let z=100; //100 ---> when z=10 is commented

    function child(){
        console.log("iam from child");
        // let z=10; //10
        console.log(z);
    }
    child()
    console.log("iam from parent");
}
parent();