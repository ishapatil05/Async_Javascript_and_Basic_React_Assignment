const newpromise=new Promise((resolve, reject) => {
    const random=Math.random();
//0.5 bacause Math.random generates random number only between 0.1...to 0.99
    if (random>0.5) {
        resolve("promise successful");
    } else {
        reject("promise rejected");
    }
});

newpromise
.then((message)=>{
    console.log(message);
})
.catch((error)=>{
    console.log(error);
})
.finally(()=>{
    console.log("Done");
    
})