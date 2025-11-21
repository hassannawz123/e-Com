import "./Header.scss";
const Header = () => {
  return (
    <>
      <header className="main-Header">
        <div className="header-content">
          <nav className="main-Nav">
            <h1 className="logo">e-Com</h1>
            <ul className="nav-links">
              <li>
                <a href="#">Home</a>
              </li>
              <li>
                <a href="#">Products</a>
              </li>
              <li>
                <a href="#">About</a>
              </li>
              <li>
                <a href="#">Contact</a>
              </li>
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
};
export default Header;
