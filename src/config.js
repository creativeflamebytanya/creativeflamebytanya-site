// ─────────────────────────────────────────────────────────────────────────────
// Creative Flame by Tanya — Central Configuration
// ─────────────────────────────────────────────────────────────────────────────
// To enable LIVE Google Sheet syncing:
// 1. Open Google Sheets and import `google-sheet-starter.csv` from this project.
// 2. Click File → Share → Publish to web → select your sheet tab → choose "CSV".
// 3. Paste the generated CSV URL inside `GOOGLE_SHEET_CSV_URL` below.
//
// Whenever you add a new row to that Google Sheet, it will appear on your live
// website automatically — no coding or redeploy needed!
// ─────────────────────────────────────────────────────────────────────────────

export const GOOGLE_SHEET_CSV_URL =
  'https://docs.google.com/spreadsheets/d/e/2PACX-1vTNvDHL-AsDhzmbpNxXb3Oi6ok1PfXPI-m1qrgx3rodDnT-3aQOu_KykPTU2wrdHdYe31oOcJ0fml6y/pub?output=csv';

export const BRAND = {
  displayName: 'Creative Flame by Tanya',
  shortName: 'Creative Flame',
  artist: 'Tanya Agrawal',
  handle: '@creativeflamebytanya',
  tagline: 'Corporate by day, artist by night.',
  bio: 'I’m Tanya Agrawal, a corporate professional by day and an artist by night. Through Creative Flame by Tanya, I create gouache and dot-mandala paintings, DIY art pieces and handmade décor that bring colour and calm into everyday spaces. Follow along for painting series, easy tutorials and art you can actually finish, one piece at a time.',
  avatarUrl:
    'https://m.media-amazon.com/images/I/71qUUchdysL._CR0%2C0%2C805%2C805_._US500_SCLZZZZZZZ_.jpg',
  affiliateTag: 'tanyaagrawal-21',
  links: {
    instagram: 'https://www.instagram.com/creativeflamebytanya',
    youtube: 'https://www.youtube.com/@CreativeFlameByTanya',
    website: 'https://creativeflamebytanya.com',
    amazonStorefront: 'https://www.amazon.in/shop/creativeflamebytanya',
  },
  marqueeItems: [
    'GOUACHE ART',
    'DOT MANDALA',
    'DIY KITS',
    'HANDMADE DÉCOR',
    'ART SUPPLIES',
    'TUTORIALS & WORKSHOPS',
    'GIFTING',
    'ARTIST’S STUDIO',
    'BRAND COLLABS',
  ],
};

// Ordered list of categories matching Tanya's Amazon Storefront (excluding HelmetRaw)
export const CATEGORY_META = [
  {
    id: 'Art Brushes',
    label: 'Art Brushes',
    subtitle: 'Taklon, liner & detail sets',
    icon: 'brush',
    pinned: true,
    accent: 'teal',
    amazonListUrl:
      'https://www.amazon.in/shop/creativeflamebytanya/list/3LH08X85MPIBU?tag=tanyaagrawal-21&ref_=aip_sf_list_spv_ofs_mixed_d',
  },
  {
    id: 'Paints',
    label: 'Paints',
    subtitle: 'Gouache, acrylic & chalk paints',
    icon: 'palette',
    pinned: false,
    accent: 'gold',
    amazonListUrl:
      'https://www.amazon.in/shop/creativeflamebytanya/list/1XJPMFGIE9IU3?tag=tanyaagrawal-21&ref_=aip_sf_list_spv_ofs_mixed_d',
  },
  {
    id: 'Acrylic Markers',
    label: 'Acrylic Markers',
    subtitle: 'Paint pens & dual-tip markers',
    icon: 'pen-tool',
    pinned: false,
    accent: 'burgundy',
    amazonListUrl:
      'https://www.amazon.in/shop/creativeflamebytanya/list/3VEX50AX03BMV?tag=tanyaagrawal-21&ref_=aip_sf_list_spv_ofs_mixed_d',
  },
  {
    id: 'Sketchbook',
    label: 'Sketchbook',
    subtitle: 'Black paper, cotton pads & canvas',
    icon: 'book-open',
    pinned: true,
    accent: 'cream',
    amazonListUrl:
      'https://www.amazon.in/shop/creativeflamebytanya/list/3NRGIPR7RS95B?tag=tanyaagrawal-21&ref_=aip_sf_list_spv_ofs_mixed_d',
  },
  {
    id: 'Art Supplies',
    label: 'Art Supplies',
    subtitle: 'Gesso, varnish, MDF & dotting tools',
    icon: 'sparkles',
    pinned: false,
    accent: 'gold',
    amazonListUrl:
      'https://www.amazon.in/shop/creativeflamebytanya/list/RHFR41X3DKZM?tag=tanyaagrawal-21&ref_=aip_sf_list_spv_ofs_mixed_d',
  },
  {
    id: 'DIY Kits',
    label: 'DIY Kits',
    subtitle: 'Giftable craft & hobby kits',
    icon: 'gift',
    pinned: false,
    accent: 'burgundy',
    amazonListUrl:
      'https://www.amazon.in/shop/creativeflamebytanya/list/1256B7JMOQY2N?tag=tanyaagrawal-21&ref_=aip_sf_list_spv_ofs_mixed_d',
  },
  {
    id: 'Art pencils',
    label: 'Art Pencils',
    subtitle: 'Watercolour & white charcoal sets',
    icon: 'pencil',
    pinned: false,
    accent: 'teal',
    amazonListUrl:
      'https://www.amazon.in/shop/creativeflamebytanya/list/3DWRWAFBRTJ6T?tag=tanyaagrawal-21&ref_=aip_sf_list_spv_ofs_mixed_d',
  },
  {
    id: 'Content Creation Gears',
    label: 'Content Gear',
    subtitle: 'Tripods, mics & desk mounts',
    icon: 'camera',
    pinned: true,
    accent: 'cream',
    amazonListUrl:
      'https://www.amazon.in/shop/creativeflamebytanya/list/2598W1M4VO1JJ?tag=tanyaagrawal-21&ref_=aip_sf_list_spv_ofs_mixed_d',
  },
  {
    id: 'Adult Money Finds',
    label: 'Adult Money Finds',
    subtitle: 'Studio treats & lifestyle upgrades',
    icon: 'shopping-bag',
    pinned: false,
    accent: 'burgundy',
    amazonListUrl:
      'https://www.amazon.in/shop/creativeflamebytanya/list/3A7SLH5U2C936?tag=tanyaagrawal-21&ref_=aip_sf_list_spv_ofs_mixed_d',
  },
  {
    id: 'PipeCleaners',
    label: 'Pipe Cleaners',
    subtitle: 'DIY floral & craft essentials',
    icon: 'flower',
    pinned: false,
    accent: 'gold',
    amazonListUrl:
      'https://www.amazon.in/shop/creativeflamebytanya/list/3QDO0QPA205AV?tag=tanyaagrawal-21&ref_=aip_sf_list_spv_ofs_mixed_d',
  },
];
