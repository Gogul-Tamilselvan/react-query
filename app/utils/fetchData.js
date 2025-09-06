export default async function fetchdata(){
        const res =await fetch("https://jsonplaceholder.typicode.com/comments?limit=10&offset=20");
        const data =await res.json();
        return data;
    }
