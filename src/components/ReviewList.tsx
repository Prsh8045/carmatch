import { StarRating } from "./StarRating";

interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export function ReviewList({ reviews }: { reviews: Review[] }) {
  if (reviews.length === 0) {
    return <p className="text-sm text-slate-500">No reviews yet.</p>;
  }

  return (
    <ul className="space-y-4">
      {reviews.map((review) => (
        <li key={review.id} className="rounded-lg border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="font-medium text-slate-800">{review.userName}</span>
            <StarRating rating={review.rating} />
          </div>
          <p className="mt-2 text-sm text-slate-600">{review.comment}</p>
        </li>
      ))}
    </ul>
  );
}
