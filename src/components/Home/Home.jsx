import { BlogList } from "../BlogList";
import { Loader } from "../Loader";
import { useFetchData } from "../../hooks";

export const Home = () => {
  const {
    data: blogs,
    isPending,
    error,
  } = useFetchData("http://localhost:8001/blogs");

  return (
    <div className="home">
      {error && <div>{error}</div>}
      {isPending && <Loader />}
      {blogs && <BlogList blogs={blogs} title="All Blogs!" />}
    </div>
  );
};
