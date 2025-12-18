import React from "react";

interface Props {
  className?: string;
  isPy16?: boolean;
  children: React.ReactNode;
}

const Container: React.FC<Props> = ({
  className = "",
  isPy16 = false,
  children,
}) => {
  return (
    <div
      className={`max-w-7xl mx-auto px-8 md:px-10 ${isPy16 ? "py-16" : "py-4 lg:py-8"} ${className} leading-tight`}
    >
      {children}
    </div>
  );
};

export default Container;
