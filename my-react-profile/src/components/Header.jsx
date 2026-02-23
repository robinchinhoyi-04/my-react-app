import './Header.css';
const Header = () => {
  return (
    
    <section id="home" className="home-section">
    <header className="header">
        <h1>My Website</h1>
      <nav>
  <ul>
    <li>
      <a href="#home">
        <i className="fa-solid fa-house"></i> Home
      </a>
    </li>
   
    <li>
      <a href="#projects">
        <i className="fa-solid fa-code"></i> Projects
      </a>
    </li>
    <li>
      <a href="#skills">
        <i className="fa-solid fa-screwdriver-wrench"></i> Skills
      </a>
    </li>
    <li>
      <a href="#contact">
        <i className="fa-solid fa-envelope"></i> Contact
      </a>
    </li>
  </ul>
</nav>
    </header>
    </section>
  );
};

export default Header
