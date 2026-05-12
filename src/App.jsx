// import { useState } from "react";
// import DefaultComp from "./defaultComp";
// import JSXExmaple from "./lib/JSXExmample";

// function App() {
//   // return <DefaultComp />;
//   const [name, setName] = useState("John Doe");
//   return (
//     <JSXExmaple name="John Doe" age={46}>
//       <p>children children</p>
//     </JSXExmaple>
//   );
// }

// export default App;

import { useState } from "react";
import DefaultComp from "./defaultComp";
import JSXExmaple from "./lib/JSXExmample";
import ProductCard from "./lib/ProductCard";
import productList from "./lib/products";
import CardList from "./lib/CardList";

function App() {
  // return <DefaultComp />;
  const [name, setName] = useState("John Doe");
  productList;
  const cardList = productList.map(
    ({ productName, productPrice, paymentOptions }, index) => {
      return (
        <ProductCard
          productName={productName}
          productPrice={productPrice}
          paymentOptions={paymentOptions}
        />
      );
    },
  );
  return (
    <>
      <CardList>{cardList}</CardList>
    </>
  );
}

export default App;
