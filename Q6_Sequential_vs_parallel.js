function createPromises(name){
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
            resolve(name);
        },1000);
    });
}

//sequential 
async function sequential(){
    let start=Date.now();

    const p1=await createPromises("Promise 1");
    const p2=await createPromises("Promise 2");
    const p3=await createPromises("Promise 3");

    let end=Date.now();
    //Date.now give current time into miliseconds so here we are just subtracting start and end value and we are getting final miliseconds.in how much miliseconds it is executed
 
    console.log(p1,p2,p3);
    console.log(`Sequential:miliseconds took for execution: ${end-start}`);

}
sequential();

//parallel
async function parallel(){
    let start=Date.now();

    const result=await Promise.all([
        createPromises("Promise1"),
        createPromises("Promise 2"),
        createPromises("Promise 3")
    ]);

    let end=Date.now();
    console.log(result);
    console.log(`Parallel:miliseconds took for execution: ${end-start}`);
}
parallel();