import "./ProductCard.css";

function ProductCard({ productName, productPrice, paymentOptions }) {
  const { count = 0, amount = 0 } = paymentOptions;
  const imgStyle = {};
  return (
    <>
      <div className="product-card">
        <h2>{productName}</h2>
        <br />
        <h6>
          From RM{productPrice} or RM{amount} for {count}
          {count > 1 ? "months" : "month"}
        </h6>
        <br />
        <img src="/" alt={productName} style={{ "align-self": "center" }} />
        <br />
      </div>
    </>
  );
}

export default ProductCard;
