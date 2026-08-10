const newpromise=new Promise((resolve) => {
    setTimeout(()=>{
        resolve("data loaded")
    },2000);
});

async function getData(){
    const result=await newpromise;
    console.log(result);
}
getData();