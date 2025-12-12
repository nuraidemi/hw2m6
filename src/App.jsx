import { useQuery } from "@tanstack/react-query";

function App() {
  const getPosts = async () => {
    const results = await fetch("https://jsonplaceholder.typicode.com/posts");
    return results.json();
  };

  const { data, isLoading, isError } = useQuery({
    queryKey: ["posts"],
    queryFn: getPosts,
  });
  console.log(isError);

  if (isLoading) return <div>Loading...</div>;

  return (
    <>
      {data?.map((post) => {
        return <h2 key={post.id}>{post.title}</h2>;
      })}
    </>
  );
}

export default App;
