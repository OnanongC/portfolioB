function Header({ title }) {
  return (
    <header className="site-header">
     <h1>{title}</h1>
     <nav>
        <ul>
          <li><a href="#">Home</a></li>
          <li><a href="#">Products</a></li>
          <li><a href="#">About</a></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
