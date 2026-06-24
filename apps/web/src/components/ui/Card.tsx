import React from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean;
  clickable?: boolean;
  noBorder?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ hoverable = false, clickable = false, noBorder = false, className = "", ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={`${
          noBorder ? "bg-white shadow-sm rounded-lg" : "card"
        } ${
          hoverable ? "hover:shadow-lg" : ""
        } ${
          clickable ? "card-interactive" : ""
        } ${className}`}
        {...props}
      />
    );
  }
);

Card.displayName = "Card";

export default Card;
