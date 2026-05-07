interface RatingStarsProps {
  rating: number;
  maxRating?: number;
}

export function RatingStars({ rating, maxRating = 5 }: RatingStarsProps) {
  return (
    <span className="inline-flex text-yellow-400" aria-label={`Rating: ${rating} de ${maxRating}`}>
      {Array.from({ length: maxRating }, (_, i) => (
        <span key={i} className="text-sm">
          {i < rating ? '★' : '☆'}
        </span>
      ))}
    </span>
  );
}