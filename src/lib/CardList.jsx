import { Children } from "react";
import "./CardList.css";

function CardList({ keyList = [], children }) {
  const cardList = Children.map(children, (v, index) => {
    return (
      <li key={`${keyList[index]}` || index} className="card">
        {v}
      </li>
    );
  });
  return (
    <>
      <ul className="card-list">{cardList}</ul>
    </>
  );
}

export default CardList;
