import { createContext, useState } from "react";

export let CounterContext = createContext();

export function CounterContextProvider(props) {
  const [count, setCount] = useState(0);
  const [userName, setUserName] = useState("");

  return (
    <CounterContext.Provider value={{ count, setCount, userName, setUserName }}>
      {props.children}
    </CounterContext.Provider>
  );
}
