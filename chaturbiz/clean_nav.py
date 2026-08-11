import glob
import re

desktop_nav_root = """<nav class="desktop-nav">
        <div class="nav-item"><a href="index.html" class="nav-link">Home</a></div>
        <div class="nav-item">
          <a href="technology.html" class="nav-link">Our Technology <span class="arrow-icon">▼</span></a>
          <div class="dropdown-menu">
            <div class="dropdown-header">CORE DELIVERY PLATFORMS</div>
            <a href="trisome.html" class="dropdown-card trisome-highlight">
              <div class="dropdown-icon icon-blue">⚡</div>
              <div>
                <div class="dropdown-card-title">TRISOME <span class="badge-pill badge-blue">FAST</span></div>
                <div class="dropdown-card-subtitle">Cetylated Ester & Acrylic Polymer Dermal Platform</div>
              </div>
            </a>
            <a href="microbead.html" class="dropdown-card microbead-highlight">
              <div class="dropdown-icon icon-green">🧬</div>
              <div>
                <div class="dropdown-card-title">MICROBEAD <span class="badge-pill badge-green">DEEP</span></div>
                <div class="dropdown-card-subtitle">Dual-Action Physical Scrub & Chemical Release</div>
              </div>
            </a>
          </div>
        </div>
        <div class="nav-item">
          <a href="products.html" class="nav-link">Products <span class="arrow-icon">▼</span></a>
          <div class="dropdown-menu">
            <div class="dropdown-header">18 CATEGORIES (177+ FORMULATIONS)</div>
            <a href="products-dermatology.html" class="dropdown-card">
              <div class="dropdown-icon icon-blue">🧪</div>
              <div>
                <div class="dropdown-card-title">DERMATOLOGY RANGE</div>
                <div class="dropdown-card-subtitle">Skin care, scalp & targeted hair drug formulations</div>
              </div>
            </a>
            <a href="products-cosmetics.html" class="dropdown-card">
              <div class="dropdown-icon icon-green">✨</div>
              <div>
                <div class="dropdown-card-title">COSMETIC RANGE</div>
                <div class="dropdown-card-subtitle">Innovative active-based cosmetic & hydration products</div>
              </div>
            </a>
            <a href="products.html" class="dropdown-card">
              <div class="dropdown-icon icon-blue">📦</div>
              <div>
                <div class="dropdown-card-title">ALL 18 CATEGORIES</div>
                <div class="dropdown-card-subtitle">Full 177+ formulation portfolio catalog</div>
              </div>
            </a>
          </div>
        </div>
        <div class="nav-item"><a href="contact.html" class="nav-link">Contact</a></div>
      </nav>"""

desktop_nav_sub = """<nav class="desktop-nav">
        <div class="nav-item"><a href="../index.html" class="nav-link">Home</a></div>
        <div class="nav-item">
          <a href="../technology.html" class="nav-link">Our Technology <span class="arrow-icon">▼</span></a>
          <div class="dropdown-menu">
            <div class="dropdown-header">CORE DELIVERY PLATFORMS</div>
            <a href="../trisome.html" class="dropdown-card trisome-highlight">
              <div class="dropdown-icon icon-blue">⚡</div>
              <div>
                <div class="dropdown-card-title">TRISOME <span class="badge-pill badge-blue">FAST</span></div>
                <div class="dropdown-card-subtitle">Cetylated Ester & Acrylic Polymer Dermal Platform</div>
              </div>
            </a>
            <a href="../microbead.html" class="dropdown-card microbead-highlight">
              <div class="dropdown-icon icon-green">🧬</div>
              <div>
                <div class="dropdown-card-title">MICROBEAD <span class="badge-pill badge-green">DEEP</span></div>
                <div class="dropdown-card-subtitle">Dual-Action Physical Scrub & Chemical Release</div>
              </div>
            </a>
          </div>
        </div>
        <div class="nav-item">
          <a href="../products.html" class="nav-link">Products <span class="arrow-icon">▼</span></a>
          <div class="dropdown-menu">
            <div class="dropdown-header">18 CATEGORIES (177+ FORMULATIONS)</div>
            <a href="../products-dermatology.html" class="dropdown-card">
              <div class="dropdown-icon icon-blue">🧪</div>
              <div>
                <div class="dropdown-card-title">DERMATOLOGY RANGE</div>
                <div class="dropdown-card-subtitle">Skin care, scalp & targeted hair drug formulations</div>
              </div>
            </a>
            <a href="../products-cosmetics.html" class="dropdown-card">
              <div class="dropdown-icon icon-green">✨</div>
              <div>
                <div class="dropdown-card-title">COSMETIC RANGE</div>
                <div class="dropdown-card-subtitle">Innovative active-based cosmetic & hydration products</div>
              </div>
            </a>
            <a href="../products.html" class="dropdown-card">
              <div class="dropdown-icon icon-blue">📦</div>
              <div>
                <div class="dropdown-card-title">ALL 18 CATEGORIES</div>
                <div class="dropdown-card-subtitle">Full 177+ formulation portfolio catalog</div>
              </div>
            </a>
          </div>
        </div>
        <div class="nav-item"><a href="../contact.html" class="nav-link">Contact</a></div>
      </nav>"""

mobile_nav_clean = """<div class="mobile-nav-links">
        <div class="mobile-nav-item"><a href="index.html" class="mobile-nav-title">Home</a></div>
        <div class="mobile-nav-item"><a href="technology.html" class="mobile-nav-title">Our Technology</a></div>
        <div class="mobile-nav-item"><a href="products.html" class="mobile-nav-title">Products</a></div>
        <div class="mobile-nav-item"><a href="contact.html" class="mobile-nav-title">Contact</a></div>
      </div>"""

footer_clean = """<footer class="site-footer" style="padding-bottom: 3.5rem;">
    <div class="container">
      <div class="footer-top-grid">
        <div class="footer-brand-col">
          <img src="assets/chaturbiz-official-logo.jpg" alt="CHaturBiz Official Logo" class="footer-logo">
          <div class="footer-tagline">— R&D in Derma & Cosmetic —</div>
          <p class="footer-desc">
            A local partner to leading multinational dermatology groups, built on two in-house delivery technologies (Trisome & Microbead) that define every formulation we bring to market.
          </p>
          <div class="footer-stats-badges">
            <span class="footer-stat-badge">18 Categories</span>
            <span class="footer-stat-badge">177+ Formulations</span>
            <span class="footer-stat-badge">360° Value Chain</span>
          </div>
        </div>

        <div>
          <h4 class="footer-col-title">Company & Solutions</h4>
          <div class="footer-links">
            <a href="about.html" class="footer-link">About Us</a>
            <a href="white-label.html" class="footer-link">White Label Solutions</a>
            <a href="rd-innovation.html" class="footer-link">R&D / Innovation</a>
            <a href="resources.html" class="footer-link">Resources & Insights</a>
            <a href="contact.html" class="footer-link">Contact Us</a>
          </div>
        </div>

        <div>
          <h4 class="footer-col-title">Technology & Products</h4>
          <div class="footer-links">
            <a href="technology.html" class="footer-link">Technology Overview</a>
            <a href="trisome.html" class="footer-link">Trisome™ Technology</a>
            <a href="microbead.html" class="footer-link">Microbead Technology</a>
            <a href="products.html" class="footer-link">All 177+ Formulations</a>
            <a href="products-dermatology.html" class="footer-link">Dermatology Range</a>
            <a href="products-cosmetics.html" class="footer-link">Cosmetic Range</a>
          </div>
        </div>

        <div>
          <h4 class="footer-col-title">Corporate Office</h4>
          <div class="footer-contact-list">
            <div class="footer-contact-item">
              <div class="footer-contact-icon">📍</div>
              <div>
                <strong>CHaturBiz Pharmaceutical</strong><br>
                320, Sahjanand Business Park, Opp. Palm Hotel,<br>
                Sardar Patel Ring Rd, Nikol, Ahmedabad, Gujarat 382350, India
              </div>
            </div>

            <div class="footer-contact-item">
              <div class="footer-contact-icon">✉️</div>
              <div>
                <a href="mailto:info.chaturbiz@gmail.com">info.chaturbiz@gmail.com</a><br>
                <a href="mailto:sales.chaturbiz@gmail.com">sales.chaturbiz@gmail.com</a>
              </div>
            </div>

            <div class="footer-contact-item">
              <div class="footer-contact-icon">📞</div>
              <div>
                Mobile / Phone: <a href="tel:+918320550935">+91 8320550935</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="footer-bottom" style="border-top: 1px solid rgba(255, 255, 255, 0.15); padding-top: 1.75rem; margin-top: 1rem;">
        <div>© 2026 CHaturBiz Pharmaceutical. All rights reserved. R&D in Derma & Cosmetic.</div>
        <div class="footer-legal-links">
          <a href="#" class="footer-link">Privacy Policy</a>
          <a href="#" class="footer-link">Terms & Conditions</a>
        </div>
      </div>
    </div>
  </footer>"""

# Root Files
for fname in glob.glob('*.html'):
    content = open(fname, 'r', encoding='utf-8').read()
    content = re.sub(r'<nav class="desktop-nav">.*?</nav>', desktop_nav_root, content, flags=re.DOTALL)
    content = re.sub(r'<footer class="site-footer".*?</footer>', footer_clean, content, flags=re.DOTALL)
    
    # Active Link Handling
    if fname == 'index.html':
        content = content.replace('href="index.html" class="nav-link"', 'href="index.html" class="nav-link active"')
    elif fname == 'technology.html':
        content = content.replace('href="technology.html" class="nav-link"', 'href="technology.html" class="nav-link active"')
    elif fname == 'products.html':
        content = content.replace('href="products.html" class="nav-link"', 'href="products.html" class="nav-link active"')
    elif fname == 'contact.html':
        content = content.replace('href="contact.html" class="nav-link"', 'href="contact.html" class="nav-link active"')
        
    open(fname, 'w', encoding='utf-8').write(content)

# Subfolder Files
for fname in glob.glob('products/*.html'):
    content = open(fname, 'r', encoding='utf-8').read()
    content = re.sub(r'<nav class="desktop-nav">.*?</nav>', desktop_nav_sub, content, flags=re.DOTALL)
    open(fname, 'w', encoding='utf-8').write(content)

print("SUCCESSFULLY UPDATED ALL HTML NAV BARS (PRODUCTS IN TOP NAV, WHITE LABEL IN FOOTER)!")
