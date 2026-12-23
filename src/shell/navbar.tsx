interface NavbarProps {
  onToggleSidebar: () => void;
}

export function Navbar({ onToggleSidebar }: NavbarProps) {
  return (
    <nav className="navbar">
      <div className="app-title">
        <button
          type="button"
          className="hamburger-menu"
          aria-label="Toggle navigation"
          onClick={onToggleSidebar}>
          <span />
          <span />
          <span />
        </button>
        <img
          src="/angular-architects-white.svg"
          alt="angular-architects logo"
          width="150"
          height="46"
        />
      </div>
    </nav>
  );
}
