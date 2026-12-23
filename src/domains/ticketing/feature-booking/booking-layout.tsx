import { NavLink, Outlet } from 'react-router';

export function BookingLayout() {
  return (
    <>
      <div className="card">
        <ul className="nav-secondary">
          <li>
            <NavLink to="flight-search">Flight</NavLink>
          </li>
          <li>
            <NavLink to="passenger-search">Passenger</NavLink>
          </li>
          <li>
            <NavLink to="summary">Summary</NavLink>
          </li>
        </ul>
      </div>
      <div className="mt-40">
        <Outlet />
      </div>
    </>
  );
}
