import type { HotelInfo } from '../data/hotel';
import styles from './hotel-card.module.css';

const MAX_STARS = 5;

interface HotelCardProps {
  hotel: HotelInfo;
}

export function HotelCard({ hotel }: HotelCardProps) {
  const stars = Math.min(hotel.stars, MAX_STARS);

  return (
    <div className="card">
      <div className={styles.media}>
        <img src={hotel.imageUrl} alt={hotel.name} />
      </div>
      <div className="card-body">
        <h2 className="card-title">{hotel.name}</h2>
        <p className="muted">{hotel.city}</p>
        <div className={styles.stars} role="img" aria-label={`${stars} stars`}>
          <span className={styles.filled}>{'★'.repeat(stars)}</span>
          {'★'.repeat(MAX_STARS - stars)}
        </div>
      </div>
    </div>
  );
}
