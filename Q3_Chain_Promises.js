const newpromise=new Promise((resolve)=>{
    resolve(5);
})
newpromise
.then((value)=>{
    console.log(value);
    return value*2;  
})
.then((value)=>{
    console.log(value);
    return value+10;   
    
})
.then((value)=>{
    console.log("final value:",value);
    
})