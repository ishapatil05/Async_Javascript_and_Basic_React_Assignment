async function getPosts(){
    try {
        const response=await fetch("https://jsonplaceholder.typicode.com/posts");
        const data=await response.json();
        const posts=data.filter((posts)=>posts.userId===1);
        // console.log(posts);
        const title=posts.map((posts)=>posts.title);
        // console.log(title);
        console.log(`User 1 has ${posts.length} posts:`);
        title.forEach((title)=>console.log("-",title));

            
    } catch (error) {
        console.log("Error:",error);
        
    }
}
getPosts();