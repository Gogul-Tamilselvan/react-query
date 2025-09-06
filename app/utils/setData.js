export default async function setData(name, email) {
  console.log("checking", name, email);

  const res = await fetch("https://jsonplaceholder.typicode.com/comments", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      postId: 2,
      id: 9,
      name: name,   // use argument
      email: email, // use argument
    }),
  });

  if (!res.ok) {
    throw new Error("Failed to post data");
  }

  const data = await res.json();
  return data;
}
