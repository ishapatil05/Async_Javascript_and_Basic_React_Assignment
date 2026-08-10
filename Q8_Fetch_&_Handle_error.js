async function getName(){
    try {
        const response=await fetch("https://jsonplaceholder.typicode.com/users/1");
        const data=await response.json();

        if(!response.ok){
            throw new Error(`HTTP ${response.status}`);
            
        }

        console.log(`${data.name}-${data.email}`);
        
    } catch (error) {
        console.log("Failed to fetch data:",error);
        
    }
}
getName();