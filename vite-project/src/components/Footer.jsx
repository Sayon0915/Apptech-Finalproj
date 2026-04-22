import "./Footer.css";

export default function Footer() {
  return (
    <footer className="nh-footer">
      <div className="nh-footer-top">
        <div>
          <div className="nh-footer-brand">NativeHustle2600</div>
          <div className="nh-footer-tagline">All Original · Baguio City</div>
        </div>
        <ul className="nh-footer-links">
          {["Shop", "About", "Cart", "Contact"].map(l => (
            <li key={l}><a href="#">{l}</a></li>
          ))}
        </ul>
      </div>
      <div className="nh-footer-bottom">
        <span className="nh-footer-copy">© 2025 NativeHustle2600. All rights reserved.</span>
        <span className="nh-footer-made">Made with 🤙 in <span>Baguio City, PH</span></span>
      </div>
    </footer>
  );
}
