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
          src="/softarc-white.svg"
          alt="Softarc logo"
          width="169"
          height="46"
        />
      </div>
    </nav>
  );
}
