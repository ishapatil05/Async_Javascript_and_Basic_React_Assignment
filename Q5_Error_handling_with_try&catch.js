const newpromise=new Promise(( resolve,reject) => {
    setTimeout(()=>{
        reject("Failed to load data");
    },2000);
});

async function getData(){
    try {
    const result=await newpromise;
    console.log(result);

    } catch (error) {
        console.log("Caught error:",error);
        
    }finally{
        console.log("Done");
        
    }
}
getData();