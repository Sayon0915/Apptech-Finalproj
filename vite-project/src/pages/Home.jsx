import "./Home.css";

import hoodieImg from "../components/pics/Hoodies.jpg";
import ClassicImg from "../components/pics/ClassicT.png";
import BandanaImg from "../components/pics/Accessories.png";
import bgImg from "../components/pics/NH.jpg"; // ✅ BACKGROUND IMAGE

const COLLECTIONS = [
  {
    id: 1,
    name: "Bandanas",
    tag: "New Arrival",
    price: "₱850",
    img: BandanaImg,
  },
  {
    id: 2,
    name: "Hoodies",
    tag: "Bestseller",
    price: "₱750",
    img: hoodieImg,
  },
  {
    id: 3,
    name: "Shirts",
    tag: "Limited",
    price: "₱620",
    img: ClassicImg,
  },
];

export default function Home() {
  return (
    <main>
      
      {/* ✅ HERO WITH BACKGROUND */}
      <section
        className="nh-hero"
        style={{
          backgroundImage: `url(${bgImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        <div className="nh-hero-overlay" />

        <div className="nh-hero-glow-left" />
        <div className="nh-hero-glow-right" />
        <div className="nh-hero-bg-text" aria-hidden="true">NativeHustle</div>

        <div className="nh-hero-center">
          <span className="nh-hero-eyebrow">
            Summer Capital of the Philippines
          </span>

          <h1 className="nh-hero-h1">
            All
            <span className="accent">Original.</span>
          </h1>

          <p className="nh-hero-sub">
            Proudly made in Baguio City · Est. 2600
          </p>

          <div className="nh-hero-ctas">
            <a href="#collections" className="nh-btn-primary">
              Browse Collections
            </a>
            <a href="#about" className="nh-btn-ghost">
              Our Story
            </a>
          </div>
        </div>

        <div className="nh-stats">
          {[
            { num: "100+", label: "Drops" },
            { num: "5K+", label: "Customers" },
            { num: "BGO", label: "Origins" },
          ].map((s) => (
            <div className="nh-stat" key={s.label}>
              <div className="nh-stat-num">{s.num}</div>
              <div className="nh-stat-label">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="nh-scroll-hint" aria-hidden="true">
          <div className="nh-scroll-line" />
          <span>Scroll</span>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="nh-marquee-wrap" aria-hidden="true">
        <div className="nh-marquee-track">
          {Array(8)
            .fill(null)
            .map((_, i) => (
              <span key={i} className="nh-marquee-item">
                All Original <span className="nh-marquee-dot">✦</span>{" "}
                BranDead DaeDnarB <span className="nh-marquee-dot">✦</span>{" "}
                Made in Baguio <span className="nh-marquee-dot">✦</span>{" "}
                NativeHustle 2600 <span className="nh-marquee-dot">✦</span>{" "}
              </span>
            ))}
        </div>
      </div>

      {/* COLLECTIONS */}
      <section id="collections" className="nh-collections">
        <div className="nh-section-header">
          <div>
            <div className="nh-section-label">Latest Drops</div>
            <h2 className="nh-section-title">Browse Our Collections</h2>
          </div>
          <a href="#" className="nh-section-link">
            View All →
          </a>
        </div>

        <div className="nh-cards-grid">
          {COLLECTIONS.map((item) => (
            <div className="nh-card" key={item.id}>
              <div className="nh-card-img-wrap">
                <img src={item.img} alt={item.name} loading="lazy" />
                <span className="nh-card-tag">{item.tag}</span>
              </div>
              <div className="nh-card-body">
                <p className="nh-card-name">{item.name}</p>
                <span className="nh-card-price">{item.price}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="nh-about-strip">
        <div>
          <p className="nh-section-label">Who We Are</p>
          <h2 className="nh-about-title">
            Rooted in <span>Baguio.</span>
          </h2>
          <p className="nh-about-body">
            NativeHustle2600 is a streetwear brand born in the heart of Baguio
            City — the Summer Capital of the Philippines. Every piece is an
            original, blending indigenous Cordillera culture with raw street
            aesthetics. No copies. No shortcuts. Just authentic hustle.
          </p>

          <div className="nh-about-tags">
            {[
              "Cordillera Roots",
              "Streetwear",
              "All Original",
              "Baguio City",
              "Independent Brand",
            ].map((t) => (
              <span className="nh-about-tag" key={t}>
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="nh-about-right">
          {[
            { num: "100%", label: "Original Designs" },
            { num: "BGO", label: "Summer Capital, PH" },
            { num: "2600", label: "Our Zip Code. Our Identity." },
          ].map((s) => (
            <div className="nh-about-stat-big" key={s.label}>
              <div className="num">{s.num}</div>
              <div className="label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}