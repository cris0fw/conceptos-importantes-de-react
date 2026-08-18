import { useRef } from "react";

export const Focus = () => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClick = () => {
    if (!inputRef.current) {
      console.log("No existe la referencia al elemento");
      return;
    }

    inputRef.current.focus();
  };

  return (
    <div>
      <input type="text" placeholder="Hace click aca" ref={inputRef} />
      <button onClick={handleClick}>Apretame</button>
    </div>
  );
};
