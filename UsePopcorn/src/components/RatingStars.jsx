import { useState } from "react";
import Star from "./Star";

function RatingStars({
  size = 48,
  color = "gold",
  starsAmount = 10,
  PermanentStars,
  setPermanentStars,
  timesUserRated,
}) {
  const [hoveringStars, setHoveringStars] = useState(0);

  function handlePermanentStars(index) {
    timesUserRated.current += 1;
    console.log(timesUserRated.current);
    setPermanentStars(index);
  }
  function handleHoveringStars(index) {
    setHoveringStars(index);
  }

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "2px" }}>
        {Array.from({ length: starsAmount }).map((_, index) => (
          <Star
            key={index}
            index={index}
            handlePermanentStars={handlePermanentStars}
            handleHoveringStars={handleHoveringStars}
            isFill={
              hoveringStars ? index < hoveringStars : index < PermanentStars
            }
            size={size}
            color={color}
          />
        ))}
      </div>
      <div style={{ fontSize: "1.5rem", color }}>
        {hoveringStars ? hoveringStars : PermanentStars}
      </div>
    </div>
  );
}

export default RatingStars;
