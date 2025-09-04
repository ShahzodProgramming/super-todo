import React, { useState } from "react";
import { useLocation } from "react-router";

export const RenderTodo = () => {
  const [data, setData] = useState([]);
  const [input, setInput] = useState("");

  let location = useLocation();

  const currentPathname = location.pathname;
  const addData = () => {
    setData([...data, input]);
  };
  return (
    <div className="mt-5 flex flex-col gap-5 ">
      <div className="wrapper w-1/2 mx-auto ">
        <p className="text-3xl mb-5">{currentPathname.substring(1)} :</p>
        <input
          className="border border-black p-2 w-[80%]"
          type="text"
          placeholder="TodoName"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          className="bg-blue-400 text-white p-2 px-5 w-[20%]"
          onClick={addData}
        >
          Add
        </button>
      </div>
      {data.map((e, i) => {
        return (
          <div key={i} className="mx-auto w-1/3">
            <p className="border border-blac p-2 flex justify-center items-center w-10">
              {i}.
            </p>
            <p className="underline">{e}</p>
          </div>
        );
      })}
    </div>
  );
};
