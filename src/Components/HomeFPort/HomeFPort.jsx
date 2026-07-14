import "./HomeFPort.css";

function HomeFPort({ coffee }) {
  return (
    <div className="MaincoffeeCard">
      {coffee.map((c) => (
        <div className="coffeeCard" key={c.id}>
          <img
            src={c.image || "/Images/dummy.jpg"}
            alt={c.title}
            className="coffeeCard_img1"
          />

          <h1>{c.title}</h1>

          <p>{c.description}</p>

          <ul>
            {Array.isArray(c.ingredients) &&
            c.ingredients?.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default HomeFPort;