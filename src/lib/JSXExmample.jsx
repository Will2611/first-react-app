import { useEffect, useState, Children } from "react";
import heroImg from "../assets/hero.png";

function JSXExmaple({ name = "John Doe", age = 42, children }) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  });
  // Example for dependency then run
  //   const dateToClock = (date) =>
  //     `${time.getHours()}:${time.getMinutes()}:${time.getSeconds()}`;
  //   const [timeAsClock, setClock] = useState(dateToClock(time));
  //   useEffect(() => {
  //     setClock(dateToClock(time));
  //   }, [time]);

  // const [firstChild, ...remainderChildren] = Children.map(children, (v) => v);

  const userInfo = (
    <div>
      <h1>Hello {name}</h1>
      <p>You are {age}</p>
      <p>Next year, you will be {age + 1}</p>
    </div>
  );

  return (
    <>
      <h1>Welcome to React</h1>
      <p> This is my First React component</p>
      {/* {children ? firstChild : <p>Nothing here</p>} */}
      <p>
        Current Time:
        {time.toLocaleTimeString()}
      </p>
      <p> Favourite programming Language</p>
      <img
        className="logo"
        src={heroImg}
        alt=""
        className="base"
        width="170"
        height="179"
      />
      {userInfo}

      {/* {remainderChildren.length > 0 ? remainderChildren : <p>No extra prop</p>} */}
    </>
  );
}
export default JSXExmaple;
