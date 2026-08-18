import { useEffect, useState } from "react";

export const PromiseError = () => {
  const [data, setData] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        throw new Error("Hay un error");
      } catch (error) {
        if (error instanceof Error) {
          setError(error.message);
        }
      }
    };
    fetchData();
  }, []);

  if (error) {
    throw error;
  }

  return <div>{data}</div>;
};
