import { NavLink } from 'react-router';

const links = [
  { to: '/home', label: 'Home' },
  { to: '/ticketing/booking', label: 'Booking' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/ticketing/reporting', label: 'Reporting' },
  { to: '/ticketing/travel-planner', label: 'Travel Planner' },
  { to: '/next-flights', label: 'Next Flights' },
  { to: '/luggage', label: 'Luggage' },
  { to: '/checkin', label: 'Check-in' },
  { to: '/about', label: 'About' },
];

interface SidebarProps {
  isOpen: boolean;
  onNavigate: () => void;
}

export function Sidebar({ isOpen, onNavigate }: SidebarProps) {
  return (
    <div className={isOpen ? 'sidebar show' : 'sidebar'}>
      <ul className="nav">
        {links.map((link) => (
          <li key={link.to}>
            <NavLink to={link.to} onClick={onNavigate}>
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
