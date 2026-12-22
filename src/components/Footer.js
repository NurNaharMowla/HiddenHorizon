
function Footer({ go }) {
  return (
    <footer className="footer">
      <h2>HiddenHorizon</h2>

      <p>Discover the Unknown. Explore Beyond the Horizon.</p>

      <div>
        <button onClick={() => go("Home")}>About Us</button>
        <button onClick={() => go("Home")}>Contact</button>
        <button onClick={() => go("Home")}>Privacy</button>
        <button onClick={() => go("Home")}>Terms</button>
      </div>

      <p>Facebook · Instagram · GitHub</p>

      <small>© 2026 HiddenHorizon. All rights reserved.</small>
    </footer>
  );
}

export default Footer;
