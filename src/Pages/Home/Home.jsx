import HomeFPort from "../../Components/HomeFPort/HomeFPort";
import "./Home.css";
import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";

export function Home() {
  const {
    data: coffee = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["coffee"],
    queryFn: async () => {
      const response = await fetch("https://api.sampleapis.com/coffee/hot");
      return response.json();
    },
  });
  if (isLoading) return <h1>Loading...</h1>;

  if (error) return <h1>Something went wrong!</h1>;

  return (
    <>
      <Link to="add-product">
        <button className="hafsa-product-submit-btn ">Second last</button>
      </Link>

      <h1 className="MaincoffeeCard__P">Coffee Project</h1>
      <div className="MaincoffeeCard">
        {coffee?.map((c) => (
          <div className="coffeeCard" key={c.id}>
            <img
              src={c.image || "/Images/dummy.jpg"}
              alt={c.title}
              className="coffeeCard_img1"
            />
            <h1 className="HomeP">{c.title}</h1>
            <p className="HomeP1">{c.description}</p>
            <ul>
              {Array.isArray(c.ingredients) &&
                c?.ingredients.map((ingredients, index) => (
                  <li key={index}>{ingredients}</li>
                ))}
            </ul>
          </div>
        ))}
      </div>

      <HomeFPort coffee={coffee} />
    </>
  );
}
