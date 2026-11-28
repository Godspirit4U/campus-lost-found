/**
 * Reference data for categories and campus locations.
 *
 * This file is the single place to change either list: the API serves it from
 * here and the frontend builds every dropdown from that response, so nothing
 * else needs editing.
 *
 * LOCATIONS_VERIFIED is true: the list below is the campus as the university
 * describes it. While it is false the report form shows a note that the list is
 * provisional, so flipping the flag is all that is needed if it changes again.
 */

const LOCATIONS_VERIFIED = true;

// Category slugs are stored on existing items, so slugs are treated as stable
// identifiers. Names and order can change freely; adding a slug is safe.
const CATEGORIES = [
  { slug: 'mobile-phones', name: 'Mobile Phones', icon: 'phone' },
  { slug: 'laptops-tablets', name: 'Laptops and Tablets', icon: 'laptop' },
  { slug: 'electronics', name: 'Chargers, Cables and Audio', icon: 'plug' },
  { slug: 'id-cards-documents', name: 'ID Cards and Documents', icon: 'id' },
  { slug: 'wallets-purses', name: 'Wallets and Purses', icon: 'wallet' },
  { slug: 'keys', name: 'Keys', icon: 'key' },
  { slug: 'bags-backpacks', name: 'Bags and Backpacks', icon: 'bag' },
  { slug: 'books-stationery', name: 'Books and Stationery', icon: 'book' },
  { slug: 'clothing', name: 'Clothing', icon: 'shirt' },
  { slug: 'jewellery-accessories', name: 'Jewellery and Accessories', icon: 'gem' },
  { slug: 'water-bottles', name: 'Water Bottles', icon: 'bottle' },
  { slug: 'sports-equipment', name: 'Sports Equipment', icon: 'ball' },
  { slug: 'other', name: 'Other', icon: 'box' },
];

// The campus has two academic blocks, one computer lab, and a cafeteria inside AB2.
// Each room is its own entry because that is how students describe where they lost
// something: "AB2 room 207", not "Academic Block 2". Anything not listed here can
// still be typed into the free-text spot field on the report form.
const BUILDINGS = [
  { slug: 'ab1-room-101', name: 'AB1 – Room 101', zone: 'academic', verified: LOCATIONS_VERIFIED },
  { slug: 'ab1-room-102', name: 'AB1 – Room 102', zone: 'academic', verified: LOCATIONS_VERIFIED },
  { slug: 'ab1-room-103', name: 'AB1 – Room 103', zone: 'academic', verified: LOCATIONS_VERIFIED },
  { slug: 'ab1-room-104', name: 'AB1 – Room 104', zone: 'academic', verified: LOCATIONS_VERIFIED },
  { slug: 'ab1-backside', name: 'AB1 – Backside', zone: 'outdoor', verified: LOCATIONS_VERIFIED },
  { slug: 'ab2-room-101', name: 'AB2 – Room 101', zone: 'academic', verified: LOCATIONS_VERIFIED },
  { slug: 'ab2-room-202', name: 'AB2 – Room 202', zone: 'academic', verified: LOCATIONS_VERIFIED },
  { slug: 'ab2-room-203', name: 'AB2 – Room 203', zone: 'academic', verified: LOCATIONS_VERIFIED },
  { slug: 'ab2-room-207', name: 'AB2 – Room 207', zone: 'academic', verified: LOCATIONS_VERIFIED },
  { slug: 'ab2-cafeteria', name: 'AB2 – Cafeteria', zone: 'social', verified: LOCATIONS_VERIFIED },
  { slug: 'computer-lab', name: 'Computer Lab', zone: 'academic', verified: LOCATIONS_VERIFIED },
];

const CATEGORY_SLUGS = CATEGORIES.map((c) => c.slug);
const BUILDING_SLUGS = BUILDINGS.map((b) => b.slug);
const ZONE_BY_BUILDING = BUILDINGS.reduce((acc, b) => {
  acc[b.slug] = b.zone;
  return acc;
}, {});

const ITEM_STATUSES = ['pending', 'active', 'claimed', 'returned', 'rejected', 'archived'];
const CLAIM_STATUSES = ['pending', 'approved', 'rejected', 'cancelled', 'collected'];
const ITEM_TYPES = ['lost', 'found'];

module.exports = {
  LOCATIONS_VERIFIED,
  CATEGORIES,
  BUILDINGS,
  CATEGORY_SLUGS,
  BUILDING_SLUGS,
  ZONE_BY_BUILDING,
  ITEM_STATUSES,
  CLAIM_STATUSES,
  ITEM_TYPES,
};
