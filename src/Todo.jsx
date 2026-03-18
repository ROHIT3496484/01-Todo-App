import React, { useEffect, useState } from "react";

export default function Todo() {
  const [val, setVal] = useState("");
  const [input, setInput] = useState("");
  const [data, setData] = useState([]);

  useEffect(() => {
    return debounce();
  }, [val]);

  const debounce = () => {
    let timer = setTimeout(() => {
      setInput(val);
    }, 1000);
    return () => clearTimeout(timer);
  };
  const handleAdd = () => {
    setData([...data, input]);
    setVal("");
  };

  const handledelete = (i) => {
    setData((item) => item.filter((_, idx) => idx !== i));
  };

  const handleedit = (i) => {
    setVal(data[i]);
    setData((item) => item.filter((_, idx) => idx !== i));
  };

  return (
    <div>
      <div>
        <div>
          <input
            type="text"
            value={val}
            onChange={(e) => setVal(e.target.value)}
          />
          <button onClick={handleAdd}>Add</button>
        </div>

        {data.length > 0 ? (
          <div style={{ border: "1px solid red", height: "auto" }}>
            {data.map((item, index) => (
              <li key={index}>
                {item}
                <button onClick={() => handledelete(index)}>Delete</button>
                <button onClick={() => handleedit(index)}>Edit</button>
              </li>
            ))}
          </div>
        ) : (
          ""
        )}
      </div>
    </div>
  );
}
