import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Copy,
  Instagram,
  Mail,
  Sparkles,
} from 'lucide-react';
import { BRAND } from '../config';

const PROOF_STATS = [
  { value: '23K+', label: 'Engaged followers' },
  { value: 'Millions', label: 'Individual reel views' },
  { value: '900K+', label: 'Brand collab reel views' },
  { value: '48 hr', label: 'Concept turnaround' },
];

const WHY_BRANDS = [
  {
    title: 'Proven reach',
    text: '23K+ engaged followers, with individual reels reaching into the millions of views and brand collaboration reels crossing 900K views.',
  },
  {
    title: 'Content that converts',
    text: 'My series and tutorial reels consistently turn viewers into followers, saves, shares and supply purchases — the audience comes to learn and shop, not just scroll.',
  },
  {
    title: 'Project, not mention',
    text: 'I build your product into a finished piece — a DIY kit becomes a festive décor reel, paints become a 6-panel series, markers become a mandala tutorial. Your product is the hero of a story, not a logo in a corner.',
  },
  {
    title: 'Full funnel',
    text: 'Reel + Stories + Amazon Storefront/Wishlink listing + comment-keyword DM flow, so interest turns into clicks.',
  },
  {
    title: 'Fast, professional delivery',
    text: 'Concepts within 48 hours, content filmed, edited and captioned end-to-end.',
  },
];

const COLLABS = [
  {
    name: 'Itsy Bitsy',
    handle: '@itsybitsycraftstore',
    detail: 'Paid partnership, festive DIY reel with 900K+ views',
    url: 'https://www.instagram.com/itsybitsycraftstore',
  },
  {
    name: 'Kitsumi',
    handle: '@kitsumi.in',
    detail: 'DIY miniature kit collaboration',
    url: 'https://www.instagram.com/kitsumi.in',
  },
  {
    name: 'DOMS',
    handle: '',
    detail: 'Art supplies collaboration',
    url: '',
  },
  {
    name: 'Knot Your Type',
    handle: '@knotyourtype_',
    detail: '3 collab reels',
    url: 'https://www.instagram.com/knotyourtype_',
  },
  {
    name: 'MR DIY India',
    handle: '@mrdiy.india',
    detail: '',
    url: 'https://www.instagram.com/mrdiy.india',
  },
  {
    name: 'Oytra',
    handle: '@oytra',
    detail: '',
    url: 'https://www.instagram.com/oytra',
  },
  {
    name: 'HS Mart',
    handle: '@hs_mart_official_',
    detail: '',
    url: 'https://www.instagram.com/hs_mart_official_',
  },
  {
    name: 'The Tranquil Stays',
    handle: '@the_tranquilstays',
    detail: '',
    url: 'https://www.instagram.com/the_tranquilstays',
  },
  {
    name: 'Azart Group and Mandala Sharing Platform',
    handle: '',
    detail: 'Community collaboration features',
    url: '',
  },
];

const FORMATS = [
  'Dedicated reel: unboxing to finished piece',
  'Series integration: your product across a multi-part painting series',
  'Tutorial: named-problem teaching reel featuring your supplies',
  'DIY object: bookmark, coaster, ornament, jacket or home-décor piece',
  'Stories + link sticker, Amazon/Wishlink listing, comment-keyword campaign',
  'Workshop / live session hosting',
];

const EMAIL_HREF =
  'mailto:creativeflamebytanya@gmail.com?subject=Brand%20Collaboration%20with%20Creative%20Flame%20by%20Tanya';

export function BrandsPitch({ onBack }) {
  const [pitchCopied, setPitchCopied] = useState(false);

  const handleCopyPitchLink = async () => {
    const pitchUrl = `${window.location.origin}${window.location.pathname}#brands`;
    try {
      await navigator.clipboard.writeText(pitchUrl);
      setPitchCopied(true);
      setTimeout(() => setPitchCopied(false), 2000);
    } catch {
      setPitchCopied(false);
    }
  };

  return (
    <section id="brands" className="brands-section">
      <div className="brands-topbar">
        <button type="button" className="back-btn" onClick={onBack}>
          <ArrowLeft size={14} />
          Back to studio
        </button>

        <button
          type="button"
          className="pill-btn pitch-copy-btn"
          onClick={handleCopyPitchLink}
        >
          {pitchCopied ? <Check size={14} /> : <Copy size={14} />}
          {pitchCopied ? 'Pitch link copied!' : 'Copy Pitch Link'}
        </button>
      </div>

      {/* Main Pitch Card */}
      <div className="glass-card brands-hero-card">
        <div className="brands-eyebrow">
          <Sparkles size={13} />
          Brand Partnerships · Pune, India
        </div>
        <h2 className="brands-heading">Work With Me — Brand Collaborations</h2>
        <p className="brands-lead">
          I’m Tanya Agrawal, the artist behind Creative Flame by Tanya (
          <a
            href={BRAND.links.instagram}
            target="_blank"
            rel="noreferrer"
            className="brands-inline-link"
          >
            @creativeflamebytanya
          </a>
          ) — corporate by day, artist by night, creating gouache and dot-mandala
          art from Pune for an audience of art lovers, DIY enthusiasts and
          home-décor shoppers.
        </p>

        {/* Proof stats strip */}
        <div className="proof-stats-grid">
          {PROOF_STATS.map((stat) => (
            <div key={stat.label} className="proof-stat-tile">
              <div className="proof-stat-value">{stat.value}</div>
              <div className="proof-stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Why brands work with me */}
      <div className="glass-card brands-block">
        <h3 className="brands-subheading">Why brands work with me</h3>
        <ul className="brands-why-list">
          {WHY_BRANDS.map((item) => (
            <li key={item.title}>
              <strong>{item.title}:</strong> {item.text}
            </li>
          ))}
        </ul>
      </div>

      {/* Previous collaborations */}
      <div className="glass-card brands-block">
        <h3 className="brands-subheading">Previous collaborations</h3>
        <div className="collab-grid">
          {COLLABS.map((c) => {
            const inner = (
              <>
                <div className="collab-card-top">
                  <span className="collab-name">{c.name}</span>
                  {c.url && <ArrowUpRight size={15} className="collab-arrow" />}
                </div>
                {c.handle && <div className="collab-handle">{c.handle}</div>}
                {c.detail && <div className="collab-detail">{c.detail}</div>}
              </>
            );
            return c.url ? (
              <a
                key={c.name}
                href={c.url}
                target="_blank"
                rel="noreferrer"
                className="collab-card"
              >
                {inner}
              </a>
            ) : (
              <div key={c.name} className="collab-card collab-card-static">
                {inner}
              </div>
            );
          })}
        </div>
      </div>

      {/* Collab formats offered */}
      <div className="glass-card brands-block">
        <h3 className="brands-subheading">Collab formats offered</h3>
        <ul className="formats-list">
          {FORMATS.map((fmt) => (
            <li key={fmt}>{fmt}</li>
          ))}
        </ul>
      </div>

      {/* CTA block */}
      <div className="brands-cta-card">
        <h3 className="brands-cta-title">Let’s create something memorable</h3>
        <div className="brands-cta-buttons">
          <a href={EMAIL_HREF} className="cta-email-btn">
            <Mail size={17} />
            Pitch Me on Email
          </a>
          <a
            href={BRAND.links.instagram}
            target="_blank"
            rel="noreferrer"
            className="cta-dm-btn"
          >
            <Instagram size={17} />
            DM on Instagram
          </a>
        </div>
        <p className="brands-cta-note">
          Media kit and rate card available on request.
        </p>
      </div>
    </section>
  );
}
