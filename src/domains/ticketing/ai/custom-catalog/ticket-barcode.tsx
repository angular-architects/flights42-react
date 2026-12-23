import { createPseudoRandom } from './pseudo-random';
import styles from './ticket-widget.module.css';

const WIDTH = 200;
const HEIGHT = 40;

interface Bar {
  x: number;
  width: number;
}

interface TicketBarcodeProps {
  seed: string;
}

export function TicketBarcode({ seed }: TicketBarcodeProps) {
  return (
    <svg
      className={styles.barcode}
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="none"
      role="img"
      aria-label="Boarding pass barcode">
      {createBars(seed).map((bar) => (
        <rect
          key={bar.x}
          x={bar.x}
          width={bar.width}
          height={HEIGHT}
          fill="currentColor"
        />
      ))}
    </svg>
  );
}

function createBars(seed: string): Bar[] {
  const random = createPseudoRandom(seed);
  const bars: Bar[] = [];
  let x = 0;
  while (x < WIDTH) {
    const width = 1 + Math.floor(random() * 4);
    bars.push({ x, width });
    x += width + 1 + Math.floor(random() * 3);
  }
  return bars;
}
