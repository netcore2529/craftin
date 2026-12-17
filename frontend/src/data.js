export const SITE = {
  phones: ["94498 89299", "63661 83259"], tel: ["+919449889299", "+916366183259"], wa: "919449889299",
  email: "craftincncstudio@gmail.com", ig: "https://www.instagram.com/craftincncstudio/",
  map: "https://maps.app.goo.gl/exeVmA9pERkBvZXE9",
  address: "Sy no 21, Srinivasapura village, Sai Baba temple road, Kogilu main road, Yelahanka, Bengaluru 560064",
};
export const NAV = [["about", "About"], ["services", "Services"], ["murals", "Stone murals"], ["panels", "3D panels"], ["serve", "Who we serve"], ["faq", "FAQ"]];
export const STATS = [["60+", "stone mural designs"], ["36", "3D wall panel designs"], ["8 ft × 4 ft", "3D panel size"], ["All Bengaluru", "based in Yelahanka"]];
export const CHECKS = ["Natural sandstone", "Customised designs", "Stone murals", "3D carving and engraving on marble", "Precision craftsmanship", "Superior quality", "Customised solutions", "On-time delivery"];
export const SERVICES = [
  { t: "Wooden jali panels", big: true, p: "Lattice screens for partitions, pooja units, wardrobes, windows and ceilings. Cut cleanly, with sharp inner corners and finished edges, in the pattern you choose or one we draw for you.", i: '<path d="M24 4L44 24L24 44L4 24Z"/><path d="M24 14L34 24L24 34L14 24Z"/><path d="M24 4V14M24 34V44M4 24H14M34 24H44"/>' },
  { t: "3D MDF wall panels", p: "Ready-to-fit 3D panels in 36 designs, 8 ft × 4 ft, for feature walls, reception areas and living rooms.", i: '<rect x="6" y="6" width="36" height="36"/><path d="M6 20H42M6 34H42M20 6V42M34 6V42"/>' },
  { t: "Name plates", p: "Engraved house, office and shop name plates in wood, with fonts and layouts matched to your entrance.", i: '<rect x="4" y="14" width="40" height="20" rx="2"/><path d="M12 24H36M12 29H28"/>' },
  { t: "Stone murals", p: "Hand-finished sandstone murals carved in 3D, from deity reliefs to nature scenes, for entrances, pooja walls and living rooms.", i: '<circle cx="24" cy="24" r="18"/><path d="M24 6C14 16 14 32 24 42C34 32 34 16 24 6Z"/>' },
  { t: "Engraving on wood, stone and marble", p: "3D carving and fine engraving for plaques, memorials, logos and custom artwork.", i: '<path d="M8 36L32 12L38 18L14 42Z"/><path d="M30 12L36 6L42 12L36 18"/>' },
  { t: "Bespoke carving work", p: "Something that is not listed here? Tell us what you need and we will tell you what is possible.", i: '<path d="M6 42L42 6"/><path d="M6 6H18V18H6ZM30 30H42V42H30Z"/>' },
];
export const MURAL_SPECS = [["Natural sandstone", "material"], ["30 mm, 50 mm", "stone thickness"], ["18 mm, 30 mm", "carving depth"], ["Teak, Mint White, Velvet Yellow", "stone colours"]];
export const PANEL_SPECS = [["36", "designs, 4001 to 4036"], ["8 ft × 4 ft", "panel size"], ["MDF / HDHMR", "material"], ["12, 18, 25 mm", "thickness"]];
export const MURALS = [3001, 3002, 3003, 3004, 3005, 3006, 3007];
export const PANELS = [4001, 4002, 4003, 4004, 4005, 4006, 4007, 4008];
export const SERVE = [["Homes", "Entrances, pooja walls, living rooms, partitions and name plates for houses and apartments."], ["Commercial spaces", "Reception walls, shop fronts, offices and showrooms that need a strong first impression."], ["Interior projects", "Custom panels and carvings cut to the size and pattern your designer or architect specifies."], ["Temples and pooja rooms", "Deity murals and carved panels in sandstone, MDF or wood."]];
export const STEPS = [["Design", "Share your space, size and reference images. We prepare the pattern and show you the layout before cutting begins."], ["Carve", "The CNC machine cuts your approved design with consistent depth and detail on your chosen wood, MDF or stone."], ["Create", "We sand and finish the piece so it is ready to install or hand over to your carpenter or designer."]];
export const WHY = [["Precision cutting", "Clean lines and repeatable accuracy across every panel in your order."], ["Custom to your project", "Your dimensions, your pattern, your material. No fixed catalogue."], ["Detailed designs", "Fine ornamental work that holds up when seen up close."], ["Homes, shops and offices", "Experience with residential, commercial and interior projects."]];
export const FAQ = [
  ["What materials do you work with?", "Natural sandstone, wood, MDF and HDHMR for carving and cutting, and we also do 3D carving and engraving on marble."],
  ["What sizes and thicknesses are the 3D wall panels?", "Our 3D MDF wall panels come in 8 ft × 4 ft, in MDF or HDHMR, with 12 mm, 18 mm and 25 mm thickness options."],
  ["What are the stone mural options?", "Murals are carved in natural sandstone, 30 mm or 50 mm thick, with a carving depth of 18 mm or 30 mm, in Teak, Mint White or Velvet Yellow."],
  ["Can you make my own design?", "Yes. We carve to your requirements. Send a sketch, photo or reference and we will advise on what is possible. Catalogue images are for reference, and very deep carving is not fully possible in the actual material."],
  ["Do you serve areas outside Yelahanka?", "Yes, we serve customers across Bengaluru."],
  ["How do I enquire or get a quote?", "Use the enquiry form, call 94498 89299 or 63661 83259, or email craftincncstudio@gmail.com with the design number, size and material."],
];

const gal = (ids, pre) => ids.map((n) => ({ n: String(n), img: `/images/${pre}-${n}.jpg` }));
export const DEFAULT_ICON = '<path d="M6 42L42 6"/><path d="M6 6H18V18H6ZM30 30H42V42H30Z"/>';
export const DEFAULTS = {
  site: { ...SITE, phones: [...SITE.phones], tel: [...SITE.tel] },
  hero: "Premium CNC carving for timeless creations. Sandstone murals, jali panels, 3D MDF wall panels and name plates, made in Yelahanka, Bengaluru.",
  about: ["Craftin CNC Studio specialises in precision CNC carving, custom cutting and decorative design for wood and stone. We make wooden jali panels, MDF designs, name plates, decorative panels, engraved designs and bespoke carving to each customer’s requirements.", "We serve Yelahanka and customers across Bengaluru, with a focus on quality workmanship, detailed designs and customised solutions for residential, commercial and interior projects."],
  stats: STATS, checks: CHECKS.map((t) => [t]), services: SERVICES,
  murals: { lead: "Natural sandstone, carved by CNC and finished by hand. Choose from over 60 designs or send us your own.", note: "Images are for reference. We can make these designs in 3D on sandstone, MDF or HDHMR. Some images show very deep carving, which is not fully possible in the actual material.", specs: MURAL_SPECS, items: gal(MURALS, "mural") },
  panels: { lead: "Transform your space with elegance and depth. Striking 3D designs, a durable build and an elegant finish, with easy installation.", note: "A selection from the catalogue. Message us the design number you like, or ask for the full catalogue.", specs: PANEL_SPECS, items: gal(PANELS, "panel") },
  work: { lead: "Recent projects from our studio.", note: "", specs: [], items: [] },
  serve: SERVE, steps: STEPS, why: WHY, faq: FAQ,
};
