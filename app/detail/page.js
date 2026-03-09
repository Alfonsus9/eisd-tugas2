import products from "../../data/dummy";
import Card from "../../components/Card";

export default function Detail() {
  return (
    <section>

      <h2>Detail Products</h2>
        
      {products.map((item) => (
        <Card
          key={item.id}
          name={item.name}
          price={item.price}
        />
      ))}

    </section>
  );
}