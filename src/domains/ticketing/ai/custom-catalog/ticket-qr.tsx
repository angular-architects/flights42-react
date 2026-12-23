import { createPseudoRandom } from './pseudo-random';
import styles from './ticket-widget.module.css';

const GRID = 21;
const FINDER_SIZE = 7;
const FINDERS = [
  { x: 0, y: 0 },
  { x: GRID - FINDER_SIZE, y: 0 },
  { x: 0, y: GRID - FINDER_SIZE },
];

interface Cell {
  x: number;
  y: number;
}

interface TicketQrProps {
  seed: string;
}

export function TicketQr({ seed }: TicketQrProps) {
  return (
    <svg
      className={styles.qr}
      viewBox={`0 0 ${GRID} ${GRID}`}
      role="img"
      aria-label="Boarding pass QR code">
      {createCells(seed).map(({ x, y }) => (
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width="1"
          height="1"
          fill="currentColor"
        />
      ))}
      {FINDERS.map(({ x, y }) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
          <rect width="7" height="7" fill="currentColor" />
          <rect x="1" y="1" width="5" height="5" fill="#fff" />
          <rect x="2" y="2" width="3" height="3" fill="currentColor" />
        </g>
      ))}
    </svg>
  );
}

function createCells(seed: string): Cell[] {
  const random = createPseudoRandom(seed);
  return Array.from({ length: GRID * GRID }, (_, index) => ({
    x: index % GRID,
    y: Math.floor(index / GRID),
  }))
    .filter((cell) => !isFinder(cell))
    .filter(() => random() > 0.5);
}

function isFinder(cell: Cell): boolean {
  return FINDERS.some(
    ({ x, y }) =>
      cell.x >= x &&
      cell.x < x + FINDER_SIZE &&
      cell.y >= y &&
      cell.y < y + FINDER_SIZE,
  );
}
