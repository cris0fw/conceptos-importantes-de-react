import { useEffect } from "react";

export const EfectExample = () => {
  useEffect(() => {
    throw new Error("Ups");
  }, []);

  return <div></div>;
};
