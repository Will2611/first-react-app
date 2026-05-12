import { Children } from "react";
import "./CardListHolder.css";

function CardListHolder({ keyList = [], children }) {
  const cardList = Children.map(children, (child, index) => {
    return (
      <li key={`${keyList[index]}` || index} className="card">
        {child}
      </li>
    );
  });
  return (
    <>
      <ul className="card-list">{cardList}</ul>
    </>
  );
}

export default CardListHolder;
