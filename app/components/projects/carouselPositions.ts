export type CarouselPosition =
  | "farPrevious"
  | "previous"
  | "active"
  | "next"
  | "farNext";

export function getCarouselPosition(
  position: CarouselPosition,
  cardWidth: number,
) {
  const NEAR_OFFSET = 0.55;
  const FAR_OFFSET = 1.0;

  const previousX = -(cardWidth * NEAR_OFFSET);
  const farPreviousX = -(cardWidth * FAR_OFFSET);
  const nextX = cardWidth * NEAR_OFFSET;
  const farNextX = cardWidth * FAR_OFFSET;

  switch (position) {
    case "farPrevious":
      return {
        x: farPreviousX,
        scale: 0.65,
        opacity: 0.35,
        zIndex: 1,
      };

    case "previous":
      return {
        x: previousX,
        scale: 0.82,
        opacity: 0.75,
        zIndex: 2,
      };

    case "active":
      return {
        x: 0,
        scale: 1,
        opacity: 1,
        zIndex: 5,
      };

    case "next":
      return {
        x: nextX,
        scale: 0.82,
        opacity: 0.75,
        zIndex: 2,
      };

    case "farNext":
      return {
        x: farNextX,
        scale: 0.65,
        opacity: 0.35,
        zIndex: 1,
      };
  }
}
