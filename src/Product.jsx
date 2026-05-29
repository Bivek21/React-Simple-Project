import "./product.css";
import Price from "./Price";

function Product({ title, idx }) {
  let oldPrices = ["12,495", "11,900", "1,599", "599"];
  let newPrices = ["899", "22,900", "32,900", "5,990"];
  let description = [
    "8,000 DPI",
    "5 programmable buttons",
    "intutuve surface",
    "Designed For Ipad Pro",
    "Designed for Ipad Pro",
    "Wireless",
  ];
  return (
    <div className="Product">
      <h4>{title}</h4>
      <p>{description[idx]}</p>

      <Price oldPrice={oldPrices[idx]} newPrice={newPrices[idx]} />
    </div>
  );
}

export default Product;
