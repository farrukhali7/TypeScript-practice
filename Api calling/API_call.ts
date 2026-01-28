interface Post{
    userId: number;
    id: number;
    title: string;
    body: string;
}
const fetchPost = async():Promise<Post[]> => {      //here posts in array are return
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    return res.json();
}
fetchPost().then(p=>{
    console.log(p[0].title);
    
})
fetchPost().then(post=>{
    console.log(post[0]);
})

// fetchPost().then(post=>{
//     console.log(post);
// })


