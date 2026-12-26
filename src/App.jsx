import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  Flame,
  Globe,
  Instagram,
  Pin,
  Search,
  Share2,
  ShoppingBag,
  Sparkles,
  X,
  Youtube,
} from 'lucide-react';
import { BRAND, CATEGORY_META, GOOGLE_SHEET_CSV_URL } from './config';
import starterCatalog from './data/catalog.json';
import { fetchSheetCatalog } from './utils/sheetSync';
import { MandalaLogo, MandalaWatermark } from './components/MandalaLogo';
import { CategoryIcon } from './components/IconMap';
import { BrandsPitch } from './components/BrandsPitch';

function cleanTitle(raw) {
  if (!raw) return '';
  const part = raw.split('|')[0].trim();
  return part.length > 72 ? `${part.slice(0, 70).trim()}…` : part;
}

function getCategoryFromHash() {
  const match = window.location.hash.match(/cat=([^&]+)/);
  if (!match) return null;
  try {
    return decodeURIComponent(match[1]);
  } catch {
    return null;
  }
}

function isBrandsHash() {
  const h = window.location.hash.toLowerCase();
  return h === '#brands' || h.startsWith('#brands?');
}

export default function App() {
  const [products, setProducts] = useState(starterCatalog);
  const [syncStatus, setSyncStatus] = useState(
    GOOGLE_SHEET_CSV_URL ? 'syncing' : 'starter'
  );
  const [activeCategory, setActiveCategory] = useState(getCategoryFromHash);
  const [showBrands, setShowBrands] = useState(isBrandsHash);
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [openNoteId, setOpenNoteId] = useState(null);
  const [copied, setCopied] = useState(false);
  const [showDock, setShowDock] = useState(false);

  // Show floating dock after scrolling down or inside a category/search/brands view
  useEffect(() => {
    const onScroll = () => setShowDock(window.scrollY > 140);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Sync with Google Sheet if GOOGLE_SHEET_CSV_URL is configured
  useEffect(() => {
    if (!GOOGLE_SHEET_CSV_URL) return;
    let cancelled = false;
    fetchSheetCatalog(GOOGLE_SHEET_CSV_URL)
      .then((rows) => {
        if (!cancelled && rows.length > 0) {
          setProducts(rows);
          setSyncStatus('live');
        } else if (!cancelled) {
          setSyncStatus('starter');
        }
      })
      .catch(() => {
        if (!cancelled) setSyncStatus('starter');
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Debounce search input
  useEffect(() => {
    const t = setTimeout(() => setDebouncedQuery(searchQuery.trim().toLowerCase()), 200);
    return () => clearTimeout(t);
  }, [searchQuery]);

  // Listen to browser hash changes
  useEffect(() => {
    const onHash = () => {
      setShowBrands(isBrandsHash());
      setActiveCategory(getCategoryFromHash());
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Build ordered categories (defined meta + any new categories added via Google Sheet)
  const categories = useMemo(() => {
    const metaMap = new Map(CATEGORY_META.map((c) => [c.id.toLowerCase(), c]));
    const grouped = new Map();

    products.forEach((p) => {
      const key = p.category.toLowerCase();
      if (!grouped.has(key)) grouped.set(key, []);
      grouped.get(key).push(p);
    });

    const list = CATEGORY_META.map((meta) => ({
      ...meta,
      items: grouped.get(meta.id.toLowerCase()) || [],
    }));

    // Automatically surface brand-new categories added in the Google Sheet
    grouped.forEach((items, key) => {
      if (!metaMap.has(key) && items.length > 0) {
        list.push({
          id: items[0].category,
          label: items[0].category,
          subtitle: 'Added via live catalog',
          icon: 'sparkles',
          pinned: false,
          accent: 'gold',
          amazonListUrl: BRAND.links.amazonStorefront,
          items,
        });
      }
    });

    return list;
  }, [products]);

  const activeCategoryObj = useMemo(
    () =>
      categories.find(
        (c) => c.id.toLowerCase() === (activeCategory || '').toLowerCase()
      ) || null,
    [categories, activeCategory]
  );

  // Filtered product view when searching or inside a category
  const visibleProducts = useMemo(() => {
    const pool = activeCategoryObj ? activeCategoryObj.items : products;
    if (!debouncedQuery) return pool;
    return pool.filter((p) => {
      const hay = `${p.title} ${p.brand} ${p.category} ${p.subtitle}`.toLowerCase();
      return hay.includes(debouncedQuery);
    });
  }, [activeCategoryObj, products, debouncedQuery]);

  const selectCategory = (catId) => {
    setOpenNoteId(null);
    setShowBrands(false);
    setSearchQuery('');
    setDebouncedQuery('');
    if (!catId) {
      setActiveCategory(null);
      window.history.replaceState(null, '', window.location.pathname);
    } else {
      setActiveCategory(catId);
      window.location.hash = `cat=${encodeURIComponent(catId)}`;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openBrandsSection = () => {
    setOpenNoteId(null);
    setActiveCategory(null);
    setSearchQuery('');
    setDebouncedQuery('');
    setShowBrands(true);
    window.location.hash = 'brands';
    setTimeout(() => {
      const el = document.getElementById('brands');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 40);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: BRAND.displayName,
          text: BRAND.tagline,
          url: window.location.href,
        });
        return;
      } catch {
        // user dismissed share sheet
      }
    }
    handleCopy();
  };

  const isSearching = debouncedQuery.length > 0;
  const showProducts = Boolean(activeCategoryObj) || isSearching;
  const marqueeLoop = [...BRAND.marqueeItems, ...BRAND.marqueeItems];

  return (
    <>
      {/* Ambient midnight studio background */}
      <div className="studio-ambient" aria-hidden="true">
        <div className="ambient-orb orb-amber" />
        <div className="ambient-orb orb-burgundy" />
        <div className="ambient-orb orb-teal" />
        <MandalaWatermark className="mandala-bg" />
      </div>

      <main className="app-shell">
        {/* Hero Bento Grid */}
        <section className="hero-bento">
          <div className="glass-card profile-card">
            <button
              type="button"
              className={`corner-brands-link ${showBrands ? 'active' : ''}`}
              onClick={openBrandsSection}
              aria-label="For Brands — Collaborations"
            >
              For Brands
            </button>
            <div className="profile-head">
              <div className="avatar-wrap">
                <div className="avatar-ring" />
                <img
                  src={BRAND.avatarUrl}
                  alt={BRAND.displayName}
                  className="avatar-img"
                />
                <MandalaLogo size={26} className="avatar-emblem" />
              </div>
              <div className="profile-text">
                <h1 className="brand-title">{BRAND.displayName}</h1>
                <a
                  href={BRAND.links.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="brand-handle"
                >
                  {BRAND.handle}
                </a>
                <p className="brand-tagline">{BRAND.tagline}</p>
              </div>
            </div>
          </div>

          <div className="social-stack">
            <a
              href={BRAND.links.instagram}
              target="_blank"
              rel="noreferrer"
              className="social-pill social-instagram"
            >
              <span className="social-pill-left">
                <Instagram size={18} />
                Instagram
              </span>
              <ArrowUpRight size={17} />
            </a>
            <a
              href={BRAND.links.amazonStorefront}
              target="_blank"
              rel="noreferrer"
              className="social-pill social-amazon"
            >
              <span className="social-pill-left">
                <ShoppingBag size={17} />
                Amazon Shop
              </span>
              <ArrowUpRight size={16} />
            </a>
            <a
              href={BRAND.links.youtube}
              target="_blank"
              rel="noreferrer"
              className="social-pill social-youtube"
            >
              <span className="social-pill-left">
                <Youtube size={17} />
                YouTube
              </span>
              <ArrowUpRight size={16} />
            </a>
            <a
              href={BRAND.links.website}
              target="_blank"
              rel="noreferrer"
              className="social-pill social-website"
            >
              <span className="social-pill-left">
                <Globe size={17} />
                Website
              </span>
              <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="glass-card hero-bio-card">
            <div className="bio-icon-badge">
              <Flame size={19} />
            </div>
            <p className="hero-bio-text">{BRAND.bio}</p>
          </div>
        </section>

        {/* Share / Copy / Sync status row */}
        <div className="action-row">
          <div className="action-buttons">
            <button type="button" className="pill-btn" onClick={handleShare}>
              <Share2 size={14} />
              Share
            </button>
            <button type="button" className="pill-btn" onClick={handleCopy}>
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? 'Copied!' : 'Copy link'}
            </button>
          </div>

          <div className="sync-badge" title="Connect a published Google Sheet CSV URL in src/config.js for instant updates">
            <span className={`sync-dot ${syncStatus === 'live' ? 'live' : ''}`} />
            {syncStatus === 'live'
              ? `${products.length} live`
              : syncStatus === 'syncing'
                ? 'Syncing…'
                : `${products.length} picks`}
          </div>
        </div>

        {/* Marquee ribbon */}
        <div className="marquee-wrap" aria-hidden="true">
          <div className="marquee-track">
            {marqueeLoop.map((item, idx) => (
              <span key={idx} className="marquee-item">
                {item}
                <span className="marquee-star">✦</span>
              </span>
            ))}
          </div>
        </div>

        {/* Main Content: Brand Pitch, Category Grid, or Product Grid */}
        {showBrands ? (
          <BrandsPitch onBack={() => selectCategory(null)} />
        ) : (
          <>
            {/* Search input */}
            <div className="search-bar">
              <Search size={17} className="search-icon" />
              <input
                type="text"
                className="search-input"
                placeholder={
                  activeCategoryObj
                    ? `Search in ${activeCategoryObj.label}…`
                    : 'Search brushes, gouache, brands…'
                }
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search products and brands"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="search-clear"
                  onClick={() => {
                    setSearchQuery('');
                    setDebouncedQuery('');
                  }}
                  aria-label="Clear search"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            {!showProducts ? (
          <section>
            <div className="section-head">
              <div className="section-title-group">
                <h2 className="section-title">Studio Collections</h2>
                <span className="section-count">{categories.length} lists</span>
              </div>
              <a
                href={BRAND.links.amazonStorefront}
                target="_blank"
                rel="noreferrer"
                className="amazon-live-btn"
              >
                Live on Amazon
                <ExternalLink size={13} />
              </a>
            </div>

            <div className="category-grid">
              {categories.map((cat) => {
                const imgs = cat.items
                  .map((it) => it.image)
                  .filter(Boolean)
                  .slice(0, 4);

                return (
                  <button
                    key={cat.id}
                    type="button"
                    className={`cat-card accent-${cat.accent}`}
                    onClick={() => selectCategory(cat.id)}
                  >
                    {cat.pinned && (
                      <span className="pin-badge">
                        <Pin size={10} />
                        Pinned
                      </span>
                    )}

                    {imgs.length > 0 ? (
                      <div className="cat-collage">
                        <img
                          src={imgs[0]}
                          alt=""
                          className="cat-collage-main"
                          loading="lazy"
                        />
                        <div className="cat-collage-side">
                          {[1, 2, 3].map((slot) =>
                            imgs[slot] ? (
                              <img key={slot} src={imgs[slot]} alt="" loading="lazy" />
                            ) : (
                              <img key={slot} src={imgs[0]} alt="" loading="lazy" style={{ opacity: 0.25 }} />
                            )
                          )}
                        </div>
                      </div>
                    ) : (
                      <div className="cat-collage-empty">
                        <CategoryIcon name={cat.icon} size={30} />
                        <span>View live list on Amazon</span>
                      </div>
                    )}

                    <div className="cat-meta-row">
                      <span className="cat-icon-chip">
                        <CategoryIcon name={cat.icon} size={13} />
                        {cat.items.length > 0
                          ? `${cat.items.length} ${cat.items.length === 1 ? 'pick' : 'picks'}`
                          : 'Amazon list'}
                      </span>
                    </div>
                    <h3 className="cat-title">{cat.label}</h3>
                    <p className="cat-sub">{cat.subtitle}</p>
                    <span className="cat-explore">Explore →</span>
                  </button>
                );
              })}
            </div>
          </section>
        ) : (
          <section>
            {activeCategoryObj && (
              <button
                type="button"
                className="back-btn"
                onClick={() => selectCategory(null)}
              >
                <ArrowLeft size={14} />
                All collections
              </button>
            )}

            <div className="section-head">
              <div className="section-title-group">
                <h2 className="section-title">
                  {activeCategoryObj ? activeCategoryObj.label : 'Search Results'}
                </h2>
                <span className="section-count">
                  {visibleProducts.length}{' '}
                  {visibleProducts.length === 1 ? 'item' : 'items'}
                </span>
              </div>

              {activeCategoryObj?.amazonListUrl && (
                <a
                  href={activeCategoryObj.amazonListUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="amazon-live-btn"
                >
                  Open list on Amazon
                  <ExternalLink size={13} />
                </a>
              )}
            </div>

            {visibleProducts.length > 0 ? (
              <div className="product-grid">
                {visibleProducts.map((product) => {
                  const isNoteOpen = openNoteId === product.id;
                  return (
                    <article key={product.id} className="product-card">
                      <div className="product-img-box">
                        {product.isNew && <span className="new-badge">NEW</span>}
                        {product.price && (
                          <span className="price-badge">{product.price}</span>
                        )}
                        {product.image ? (
                          <img
                            src={product.image}
                            alt={product.title}
                            loading="lazy"
                          />
                        ) : (
                          <CategoryIcon name="sparkles" size={32} />
                        )}
                        {product.note && (
                          <button
                            type="button"
                            className="note-trigger"
                            onClick={() => setOpenNoteId(product.id)}
                          >
                            <Sparkles size={12} />
                            Tanya’s note
                          </button>
                        )}
                      </div>

                      {product.brand && (
                        <div className="product-brand">{product.brand}</div>
                      )}
                      <h3 className="product-title" title={product.title}>
                        {cleanTitle(product.title)}
                      </h3>
                      {product.subtitle && (
                        <p className="product-subtitle">{product.subtitle}</p>
                      )}

                      <a
                        href={product.url || BRAND.links.amazonStorefront}
                        target="_blank"
                        rel="noreferrer"
                        className="product-shop-btn"
                      >
                        Shop on Amazon →
                      </a>

                      {isNoteOpen && (
                        <div className="note-overlay">
                          <button
                            type="button"
                            className="note-close"
                            onClick={() => setOpenNoteId(null)}
                            aria-label="Close note"
                          >
                            <X size={14} />
                          </button>
                          <span className="note-label">✦ Why I love it</span>
                          <p className="note-body">“{product.note}”</p>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="empty-state">
                <CategoryIcon
                  name={activeCategoryObj?.icon || 'sparkles'}
                  size={34}
                />
                <h3>
                  {isSearching
                    ? 'No matching picks found'
                    : `Browse ${activeCategoryObj?.label} live on Amazon`}
                </h3>
                <p>
                  {isSearching
                    ? 'Try another brush, paint, or brand keyword — or clear your search.'
                    : 'Any items you add to this category in your Google Sheet will appear right here automatically. In the meantime, you can explore the full live list directly on Amazon.'}
                </p>
                {isSearching ? (
                  <button
                    type="button"
                    className="pill-btn"
                    onClick={() => {
                      setSearchQuery('');
                      setDebouncedQuery('');
                    }}
                  >
                    Clear search
                  </button>
                ) : (
                  <a
                    href={
                      activeCategoryObj?.amazonListUrl ||
                      BRAND.links.amazonStorefront
                    }
                    target="_blank"
                    rel="noreferrer"
                    className="amazon-live-btn"
                  >
                    Open {activeCategoryObj?.label} on Amazon
                    <ExternalLink size={14} />
                  </a>
                )}
              </div>
            )}
          </section>
        )}
          </>
        )}

        {/* Footer */}
        <footer className="site-footer">
          <MandalaLogo size={32} />
          <div>
            <strong>{BRAND.displayName}</strong> · some links are Amazon
            affiliate links ({BRAND.affiliateTag})
          </div>
          <div className="footer-links">
            <a href={BRAND.links.instagram} target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a href={BRAND.links.youtube} target="_blank" rel="noreferrer">
              YouTube
            </a>
            <a href={BRAND.links.website} target="_blank" rel="noreferrer">
              Website
            </a>
            <a
              href={BRAND.links.amazonStorefront}
              target="_blank"
              rel="noreferrer"
            >
              Amazon Storefront
            </a>
            <button
              type="button"
              className="footer-brands-link"
              onClick={openBrandsSection}
            >
              For Brands
            </button>
          </div>
        </footer>
      </main>

      {/* Floating Bottom Category Dock (appears on scroll or sub-views, matching reference) */}
      <nav
        className={`bottom-dock-wrap ${showDock || showProducts || showBrands ? 'visible' : ''}`}
        aria-label="Quick category navigation"
        aria-hidden={!(showDock || showProducts || showBrands)}
      >
        <div className="bottom-dock">
          <button
            type="button"
            className={`dock-btn ${!activeCategoryObj && !isSearching ? 'active' : ''}`}
            onClick={() => selectCategory(null)}
            title="All Collections"
            aria-label="All Collections"
          >
            <CategoryIcon name="home" size={17} />
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`dock-btn ${activeCategoryObj?.id === cat.id ? 'active' : ''}`}
              onClick={() => selectCategory(cat.id)}
              title={cat.label}
              aria-label={cat.label}
            >
              <CategoryIcon name={cat.icon} size={17} />
            </button>
          ))}
        </div>
      </nav>
    </>
  );
}
