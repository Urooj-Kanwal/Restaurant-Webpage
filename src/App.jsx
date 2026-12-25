import React from "react";
import "./App.css";
import foodImg from "./assets/food.png";
import tandoorImg from "./assets/tandoor.png";
import salmonImg from "./assets/salmon.png";
import fishImg from "./assets/fish-curry.png";
import chickenImg from "./assets/butter-chicken.png";
import mainImg from "./assets/table-main.png";
import img1 from "./assets/table-1.png";
import img2 from "./assets/table-2.png";
import img3 from "./assets/table-3.png";
import img4 from "./assets/table-4.png";
import tableBg from "./assets/table-bg.jpg";

function App() {
  return (
    <div className="app">

      {/* ===== LOGO, NAVBAR ===== */}
      <header className="hero">
        <nav className="navbar">
          <div className="logo">MASALA YARD</div>
          <div className="nav-links">
            <a href="#menu">Menu</a>
            <a href="#gallery">Gallery</a>
            <a href="#location">Location</a>
            <a href="#reserve">Reserve</a>
          </div>
          <button className="btn-top">RESERVE A TABLE</button>
        </nav>

        <div className="hero-content">
          <div className="hero-left">
            <p className="eyebrow">GRAND TRUNK ROAD KITCHEN • EST. 2024</p>
            <h1>FIRE.<br />SPICE.<br /><span>FAMILY</span><br /><span>TABLE.</span></h1>
            <div className="dots">............................</div>
            <p className="desc">Regional Indian cooking built around a wood-fired tandoor — bold, unapologetic flavors served family-style for everyone who walks through the door.</p>
            <div className="hero-buttons">
              <button className="btn-solid">Reserve a Table</button>
              <button className="btn-outline">View Menu</button>
            </div>
            <div className="open-badge"><span className="dot"></span> Open now • Kitchen closes 11:00 PM</div>
          </div>
          <div className="hero-right"><img src={foodImg} alt="Tandoor platter" /></div>
        </div>
      </header>

      {/* ===== KITCHEN ===== */}
      <section className="kitchen">
        <div className="kitchen-left">
          <h2>A KITCHEN<br />BUILT ON FIRE</h2>
          <div className="dots">....................</div>
          <p>Masala Yard draws recipes from the Grand Trunk Road corridor — Punjab, Delhi, Bengal, Kerala — reworked for a modern Portland table. Every curry starts in the tandoor; every spice blend is ground in-house daily.</p>
          <p className="mt">We keep it simple: seasonal produce, slow-cooked proteins, and a family-style format that turns strangers into a shared table.</p>
        </div>
        <div className="kitchen-right"><img src={tandoorImg} alt="Tandoor fire" /></div>
      </section>

      {/* ===== TANDOOR ===== */}
      <section className="tandoor" id="menu">
        <div className="tandoor-head">
          <div><h2>FROM THE TANDOOR</h2><div className="dots">....................</div></div>
          <button className="btn-outline">View Full Menu</button>
        </div>
        <div className="tandoor-grid">
          <div className="dish-card">
            <img src={salmonImg} alt="Salmon" />
            <div className="dish-top"><h3>Tandoori Salmon Tikka</h3><span>$24</span></div>
            <p>Marinated in yogurt and smoked paprika, roasted in the tandoor until charred and flaky.</p>
            <div className="tags"><span>GLUTEN-FREE</span><span>🌶 MEDIUM HEAT</span></div>
          </div>
          <div className="dish-card">
            <img src={fishImg} alt="Fish Curry" />
            <div className="dish-top"><h3>Kerala Coconut Fish Curry</h3><span>$22</span></div>
            <p>Slow-simmered in toasted coconut milk with mustard seeds, curry leaves, and tamarind.</p>
            <div className="tags"><span>GLUTEN-FREE</span><span>🌶 MILD HEAT</span></div>
          </div>
          <div className="dish-card">
            <img src={chickenImg} alt="Butter Chicken" />
            <div className="dish-top"><h3>Truffle Butter Chicken</h3><span>$21</span></div>
            <p>Tandoori chicken finished in a spiced tomato cream reduction with a whisper of truffle oil.</p>
            <div className="tags"><span>VEGETARIAN OPTION</span><span>🌶 MILD HEAT</span></div>
          </div>
        </div>
      </section>

      {/* ===== DIETARY ===== */}
      <section className="dietary">
        <h2>DIETARY & ALLERGEN TRANSPARENCY</h2>
        <div className="dietary-grid">
          <div>
            <i className="fas fa-leaf dietary-icon"></i>
            <h3>Vegetarian</h3>
            <p>Full vegetarian menu with clearly marked plant-forward dishes.</p>
          </div>
          <div>
            <i className="fas fa-seedling dietary-icon"></i>
            <h3>Vegan Options</h3>
            <p>Multiple vegan curries and sides, never an afterthought.</p>
          </div>
          <div>
            <i className="fas fa-wheat-awn-circle-exclamation dietary-icon"></i>
            <h3>Gluten-Free</h3>
            <p>Clearly labeled GF dishes; rice and millet alternatives available.</p>
          </div>
          <div>
            <i className="fas fa-shield-heart dietary-icon"></i>
            <h3>Allergen Info</h3>
            <p>Full allergen guide on request; ask your server anytime.</p>
          </div>
        </div>
      </section>

      {/* ===== LOCATION ===== */}
      <section className="location" id="location">
        <div className="location-left">
          <h2>FIND THE YARD</h2>
          <div className="dots">....................</div>
          <p><b>Address:</b> 214 Trestle Row, Portland, OR 97209</p>
          <p><b>Neighborhood:</b> Pearl District</p>
          <p><b>Hours:</b> Mon – Thu 5 – 10 PM · Fri – Sat 5 – 11 PM · Sun 4 – 9 PM</p>
          <div className="location-buttons">
            <button className="btn-outline">Get Directions</button>
            <button className="btn-outline">📞 Call Restaurant</button>
          </div>
        </div>
        <div className="location-right">
          <div className="map-card">
            <span className="map-label">MAP VIEW</span>
            <div className="map-box">Interactive map — 214 Trestle Row, Portland, OR 97209</div>
            <div className="map-row"><span>Parking</span><span>Street + Trestle Row garage</span></div>
            <div className="map-row"><span>Transit</span><span>NW 10th & Everett stop, 2 min walk</span></div>
            <div className="map-row"><span>Accessibility</span><span>Step-free entrance, accessible restroom</span></div>
          </div>
        </div>
      </section>

      {/* ===== GALLERY ===== */}
      <section className="gallery" id="gallery" style={{ backgroundImage: `url(${tableBg})` }}>
        <div className="gallery-head">
          <h2>THE TABLE</h2>
          <button className="btn-outline">View Full Gallery</button>
        </div>
        <div className="gallery-grid">
          <div className="gallery-main"><img src={mainImg} alt="Restaurant" /></div>
          <div><img src={img1} alt="Dips" /></div>
          <div><img src={img2} alt="Drink" /></div>
          <div><img src={img3} alt="Dessert" /></div>
          <div><img src={img4} alt="Kitchen" /></div>
        </div>
      </section>

      {/* ===== REVIEWS ===== */}
      <section className="reviews">
        <h2>WHAT PEOPLE ARE SAYING</h2>
        <div className="reviews-grid">
          <div className="review-card"><p>"The tandoori salmon is the best thing I've had in the Pearl District. Family-style service makes you actually want to linger."</p><span>— Priya M. · Pearl District regular</span></div>
          <div className="review-card"><p>"Finally an Indian spot that takes its gluten-free game seriously. The coconut fish curry is unreal."</p><span>— Marcus T. · First-time visitor</span></div>
          <div className="review-card"><p>"We booked for our anniversary and they made it feel like we were dining at someone's home. Generous, warm, unforgettable."</p><span>— Elena & Sam · Anniversary dinner</span></div>
        </div>
      </section>

      {/* ===== RESERVE ===== */}
      <section className="reserve" id="reserve">
        <h2>RESERVE A TABLE</h2>
        <div className="dots">............................</div>
        <p>Walk-ins welcome, but the tandoor books up fast on weekends.<br />Secure your corner of the family table.</p>
        <div className="reserve-buttons">
          <button className="btn-solid">Reserve Now</button>
          <button className="btn-outline">Order for Pickup</button>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="footer">
        <div className="footer-grid">
          <div><h3>MASALA YARD</h3><p>Regional Indian cuisine, family-style. Portland,<br />Oregon.</p></div>
          <div className="footer-col"><h4>Navigate</h4><a href="#menu">Menu</a><a href="#gallery">Gallery</a><a href="#location">Location</a><a href="#reserve">Reserve</a></div>
          <div className="footer-col"><h4>Visit</h4><p>214 Trestle Row</p><p>Portland, OR 97209</p><p className="mt">(503) 555-0142</p></div>
          <div className="footer-col"><h4>Hours</h4><div className="hours-row"><span>Mon – Thu</span><span>5 – 10 PM</span></div><div className="hours-row"><span>Fri – Sat</span><span>5 – 11 PM</span></div><div className="hours-row"><span>Sunday</span><span>4 – 9 PM</span></div></div>
        </div>
        <div className="footer-line"></div>
        <p className="footer-copy">© 2024 MASALA YARD. ALL RIGHTS RESERVED.</p>
      </footer>

    </div>
  );
}

export default App;