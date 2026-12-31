import { Search, Sun, Moon, Menu } from "lucide-react";

export default function Header({ title, dark, setDark, openSidebar }) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="menu-toggle" onClick={openSidebar}>
          <Menu size={21} />
        </button>

        <div>
          <span className="breadcrumb">WORKSPACE /</span>
          <h2>{title}</h2>
        </div>
      </div>

      <div className="topbar-actions">
        <button
          className="icon-button theme-button"
          onClick={() => setDark(!dark)}
          aria-label="Toggle theme"
        >
          {dark ? <Sun size={19} /> : <Moon size={19} />}
        </button>

        <button className="profile-avatar" aria-label="Profile">
          N
        </button>
      </div>
    </header>
  );
}