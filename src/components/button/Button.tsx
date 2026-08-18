import type { ReactNode } from "react";
import { useGlobalContext } from "../../context/global.context";

interface Props {
  children: ReactNode;
  parentMethod: () => void;
}

interface ChildrenProps {
  children: ReactNode;
}

export const ColorRed = ({ children }: ChildrenProps) => {
  return <div style={{ color: "red" }}>{children}</div>;
};

export const Button = ({ children, parentMethod }: Props) => {
  const { setValue } = useGlobalContext();

  const handleClick = () => {
    parentMethod();
    setValue(5);
  };

  return (
    <button className="custom-button" onClick={handleClick}>
      {children}
    </button>
  );
};
