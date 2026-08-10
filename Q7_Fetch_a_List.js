async function getData() {
    try{
        const res=await fetch("https://jsonplaceholder.typicode.com/posts");
        const data=await res.json();

       data.slice(0,5).forEach((post,index)=>{
        console.log(`${index+1}.${post.title}`);
        
       })
    }
   catch(error){
    console.log("failed to fetch posts:",error);
    
   }
}
getData();