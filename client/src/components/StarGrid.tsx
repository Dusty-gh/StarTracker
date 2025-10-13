import StarCard, { type StarDesignType } from "./StarCard";
import type { Star } from "@shared/schema";

interface StarGridProps {
  stars: Star[];
  muted?: boolean;
  newStarId?: string | null;
}

export default function StarGrid({ stars, muted = false, newStarId }: StarGridProps) {
  return (
    <div className={`grid grid-cols-3 md:grid-cols-5 gap-3 md:gap-4 ${muted ? 'opacity-60' : ''}`}>
      {stars.map((star) => (
        <StarCard
          key={star.id}
          id={star.id}
          designType={star.designType as StarDesignType}
          timestamp={new Date(star.createdAt)}
          memeUrl={star.memeUrl}
          isNew={star.id === newStarId}
        />
      ))}
    </div>
  );
}
