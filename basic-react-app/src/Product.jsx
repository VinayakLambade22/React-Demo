import "./Product.css";
import Price from "./Price";

function Product({ title, idx }) {
  let oldPrices = ["$100", "$200", "$300", "$400"];
  let newPrices = ["$50", "$100", "$150", "$200"];
  let description = [
    ["8,0000 DPI" , "12 hours of battery"],
    ["intuitive surface", "design for macbook pro"],
    ["designed for ipad pro","5 Processor"],
    ["wireless","optical sensor"],
  ];
  return (
    <div className="Product">
      <h4>{title}</h4>
      <p>{description[idx][0]}</p>
      <p>{description[idx][1]}</p>
      <Price oldPrice={oldPrices[idx]} newPrice={newPrices[idx]} />
    </div>
  );
}

export default Product;
