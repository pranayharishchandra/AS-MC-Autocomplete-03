import { useEffect, useState } from "react";

export default function AutoComp() {
  const BACKEND = "https://dummyjson.com/recipes/search?q=";
  const [text, setText] = useState("");
  const [cacheData, setCacheData] = useState({});

  const [filterArray, setFilterArray] = useState([]);

  function handleTextChange(e) {
    setText(e.target.value);
  }

  async function fetchData() {
    if (text === "") {
      return;
    }
    if (cacheData[text]) {
      console.log("CACHED RESULT: ", cacheData[text]);
      setFilterArray(cacheData[text]);
      return;
    }
    try {
      const result = await fetch(BACKEND + text);
      const data = await result.json();
      setFilterArray(data.recipes);
      setCacheData((prev) => {
        return { ...prev, [text]: data.recipes };
      });
    } catch (e) {
      console.log("error fetching data ", e);
    }

    console.log("CACHED: ", text);
  }

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      fetchData();
    }, 1000);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [text]);

  return (
    <div className="auto-complete-container">
      <input
        className="input-search"
        type="search"
        value={text}
        onChange={(e) => handleTextChange(e)}
        style={{ width: "100%" }}
      />
      {text !== "" && (
        <div className="result-container">
          {filterArray.map((product) => {
            return (
              <div key={product.id} className="result">
                {product.name}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
