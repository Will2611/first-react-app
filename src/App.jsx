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
import CardListHolder from "./lib/CardListHolder";

function App() {
  // return <DefaultComp />;
  const [name, setName] = useState("John Doe");
  productList;
  const cardList = productList.map(
    ({ productName, productPrice, paymentOptions }) => {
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
      <CardListHolder keyList={productList.map(({ id }) => id)}>
        {cardList}
      </CardListHolder>
    </>
  );
}

export default App;
