import { useEffect, useState } from 'react';
import { loadRatings, onRatingsChange, type Ratings } from '../../lib/skillRatings';

// The visitor's ratings, kept in step across every island and tab. Empty on
// the first render, so the server's HTML and the first client render match.
export function useRatings(): Ratings {
  const [ratings, setRatings] = useState<Ratings>({});
  useEffect(() => {
    setRatings(loadRatings());
    return onRatingsChange(setRatings);
  }, []);
  return ratings;
}
