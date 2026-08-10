const newpromise=new Promise((resolve) => {
    setTimeout(()=>{
        resolve("data loaded")
    },2000);
});

newpromise.then((message)=>{
    console.log(message);
    
})