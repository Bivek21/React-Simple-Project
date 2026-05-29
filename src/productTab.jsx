import Product from "./Product.jsx";

function ProductTab() {
  let styles = {
    display: "flex",
    flexwrap: "wrap",
    justifyContent: "Center",
    alignitems: "center",
  };
  return (
    <div style={styles}>
      <Product title="Logitech MX master" idx={0} />
      <Product title="apple Pencil(2nd Gen)" idx={1} />
      <Product title="Zebronics Zeb-Transform" idx={2} />
      <Product title="Petronics Toad 23" idx={3} />
    </div>
  );
}

export default ProductTab;
