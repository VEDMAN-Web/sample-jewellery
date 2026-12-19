// All shop content lives in this one file: products, FAQs, store timings and contact details.

export const SHOP = {
  name: 'Aarna Jewellers',
  phoneDisplay: '+91 93162 33795',
  phoneTel: '+919316233795',
  whatsapp: '919316233795',
  address: '12, Ratan Pol Road, Near Gold Market, Ahmedabad, Gujarat 380001',
  mapsUrl: 'https://maps.google.com/?q=Gold+Market+Ahmedabad',
};

export const NAV = [
  { href: '/', label: 'Home' },
  { href: '/collection/', label: 'Collection' },
  { href: '/about/', label: 'About' },
  { href: '/faq/', label: 'FAQ' },
  { href: '/contact/', label: 'Contact' },
];

export const waLink = (text: string) => `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(text)}`;
export const WA_HOME = waLink('Hi Aarna Jewellers, I saw your website and would like to know more.');

export type Category = 'necklaces' | 'earrings' | 'bangles' | 'rings' | 'silver';

export type Product = {
  id: string;
  name: string;
  cat: Category;
  type: string;
  purity: string;
  grams: number;
  making: string;
  huid: string;
  tag?: 'NEW' | 'BESTSELLER';
  order: number;
  img: string;
  desc: string;
};

export const PRODUCTS: Product[] = [
  {"id": "rani-bridal-set", "name": "Rani bridal set", "cat": "necklaces", "type": "BRIDAL SET", "purity": "22K (916)", "grams": 48.6, "making": "12%", "huid": "AA5C3A", "tag": "NEW", "order": 1, "img": "/img/hero.jpg", "desc": "A temple-style necklace with matching jhumkas, hand-finished by our karigars. The antique gold polish and small ruby drops make it the centre of any bridal look, yet it sits light and comfortable for a full day of ceremonies."},
  {"id": "lakshmi-temple-choker", "name": "Lakshmi temple choker", "cat": "necklaces", "type": "NECKLACE", "purity": "22K (916)", "grams": 36.2, "making": "11%", "huid": "A86FBF", "tag": "BESTSELLER", "order": 6, "img": "/img/choker.jpg", "desc": "Goddess Lakshmi motifs in rich antique gold, finished with ruby-red stones and a soft gold tassel back chain. A classic choker that families pass on for generations."},
  {"id": "kundan-bridal-necklace", "name": "Kundan bridal necklace", "cat": "necklaces", "type": "BRIDAL SET", "purity": "22K · kundan", "grams": 62.4, "making": "14%", "huid": "ABF061", "tag": "NEW", "order": 11, "img": "/img/n-kundan.jpg", "desc": "Uncut polki stones set in 22K gold with rows of green bead drops, and matching earrings. Made for the main wedding day, it photographs beautifully under stage lights."},
  {"id": "peacock-emerald-necklace", "name": "Peacock emerald necklace", "cat": "necklaces", "type": "NECKLACE", "purity": "22K (916)", "grams": 44.7, "making": "13%", "huid": "A42C49", "tag": "BESTSELLER", "order": 16, "img": "/img/n-peacock.jpg", "desc": "Twin peacocks at the centre, with green emerald-colour drops all around. A festive piece for Navratri, receptions and family functions."},
  {"id": "rani-haar-long", "name": "Rani haar long necklace", "cat": "necklaces", "type": "LONG NECKLACE", "purity": "22K (916)", "grams": 58.9, "making": "12%", "huid": "A8D904", "order": 21, "img": "/img/n-ranihaar.jpg", "desc": "Four strands of fine gold beads gathered into a ruby-set pendant with pearl hangings. It falls below the chest and pairs well with a short choker for a layered bridal look."},
  {"id": "lakshmi-kasu-mala", "name": "Lakshmi kasu mala", "cat": "necklaces", "type": "COIN NECKLACE", "purity": "22K (916)", "grams": 41.3, "making": "10%", "huid": "AAC264", "order": 26, "img": "/img/n-kasu.jpg", "desc": "A row of Lakshmi coins strung between gold beads, in the South Indian style. A lucky gift for weddings, griha pravesh and Akshaya Tritiya."},
  {"id": "leaf-daily-necklace", "name": "Leaf daily-wear necklace", "cat": "necklaces", "type": "DAILY WEAR", "purity": "22K (916)", "grams": 9.8, "making": "9%", "huid": "A3E4C7", "order": 31, "img": "/img/n-leaf.jpg", "desc": "A light chain with a small spray of gold leaves at the front. Comfortable enough to wear every day, to office or college."},
  {"id": "polki-pearl-choker", "name": "Polki pearl choker", "cat": "necklaces", "type": "CHOKER", "purity": "22K · polki", "grams": 38.5, "making": "14%", "huid": "A08EFA", "order": 36, "img": "/img/n-polki.jpg", "desc": "Polki stones in a wide gold choker, edged with small pearls. It sits close to the neck and looks rich with both sarees and lehengas."},
  {"id": "diamond-mangalsutra", "name": "Diamond mangalsutra", "cat": "necklaces", "type": "MANGALSUTRA", "purity": "18K · diamonds", "grams": 8.2, "making": "12%", "huid": "AF9B7C", "order": 41, "img": "/img/mangalsutra.jpg", "desc": "A modern mangalsutra with a fine double strand of black beads and a small diamond pendant. Elegant enough for office and everyday wear."},
  {"id": "lotus-pendant-chain", "name": "Lotus pendant chain", "cat": "necklaces", "type": "PENDANT", "purity": "22K (916)", "grams": 5.4, "making": "9%", "huid": "A776F6", "order": 46, "img": "/img/pendant.jpg", "desc": "An open lotus pendant on an 18-inch fine chain. A thoughtful gift for birthdays, Diwali or a first job."},
  {"id": "pearl-drop-jhumkas", "name": "Pearl drop jhumkas", "cat": "earrings", "type": "JHUMKAS", "purity": "22K (916)", "grams": 14.8, "making": "10%", "huid": "AB265D", "tag": "BESTSELLER", "order": 2, "img": "/img/jhumka.jpg", "desc": "Dome jhumkas with a flower top and a row of fresh-water pearls that sway as you move. Light enough for daily wear, grand enough for weddings."},
  {"id": "ruby-chandbali", "name": "Ruby chandbali earrings", "cat": "earrings", "type": "CHANDBALI", "purity": "22K (916)", "grams": 16.2, "making": "11%", "huid": "A54DEC", "tag": "NEW", "order": 7, "img": "/img/e-chandbali.jpg", "desc": "Half-moon chandbalis with pink ruby-colour stones and a fringe of pearls. A favourite for sangeet and mehendi."},
  {"id": "kundan-maang-tikka", "name": "Kundan maang tikka", "cat": "earrings", "type": "BRIDAL", "purity": "22K · kundan", "grams": 11.3, "making": "14%", "huid": "A10AC0", "order": 12, "img": "/img/tikka.jpg", "desc": "Polki-style kundan stones in a teardrop frame with pearl hangings. Pairs beautifully with our Rani bridal set."},
  {"id": "flower-gold-studs", "name": "Flower gold studs", "cat": "earrings", "type": "STUDS", "purity": "22K (916)", "grams": 3.1, "making": "8%", "huid": "ABD911", "order": 17, "img": "/img/e-studs.jpg", "desc": "Small five-petal flowers with a textured centre and a screw back. The everyday studs most mothers buy for their daughters."},
  {"id": "classic-gold-hoops", "name": "Classic gold hoops", "cat": "earrings", "type": "HOOPS", "purity": "22K (916)", "grams": 6.4, "making": "8%", "huid": "A26D5E", "order": 22, "img": "/img/e-hoops.jpg", "desc": "Smooth, polished hoops with a snap lock. Simple and modern, they go with western wear and kurtis alike."},
  {"id": "diamond-drop-earrings", "name": "Diamond drop earrings", "cat": "earrings", "type": "DIAMOND", "purity": "18K · diamonds", "grams": 5.2, "making": "15%", "huid": "A760BE", "order": 27, "img": "/img/e-diamonddrop.jpg", "desc": "A flower stud with a pear-shaped diamond drop below. Sparkles under evening light at receptions and parties."},
  {"id": "temple-ruby-jhumkas", "name": "Temple ruby jhumkas", "cat": "earrings", "type": "JHUMKAS", "purity": "22K (916)", "grams": 22.6, "making": "12%", "huid": "A23C13", "order": 32, "img": "/img/e-templejhumka.jpg", "desc": "Antique-finish jhumkas with Goddess Lakshmi on the top, ruby stones and a gold bead fringe. Heavy, traditional and made to last."},
  {"id": "kaan-chain-jhumkas", "name": "Kaan chain jhumkas", "cat": "earrings", "type": "JHUMKAS", "purity": "22K (916)", "grams": 18.9, "making": "12%", "huid": "A4475E", "order": 37, "img": "/img/e-kaanchain.jpg", "desc": "Gold jhumkas with an attached ear chain that hooks into the hair. Takes the weight off the ear lobe for long functions."},
  {"id": "kids-gold-bali", "name": "Kids gold bali", "cat": "earrings", "type": "KIDS", "purity": "22K (916)", "grams": 1.8, "making": "8%", "huid": "AA5D79", "order": 42, "img": "/img/e-kidsbali.jpg", "desc": "Tiny gold balis with a bead in the centre and a smooth clasp, safe for children. A common first-earring gift."},
  {"id": "emerald-halo-studs", "name": "Emerald halo studs", "cat": "earrings", "type": "STUDS", "purity": "22K · emerald", "grams": 4.3, "making": "11%", "huid": "A6BF00", "order": 47, "img": "/img/e-emerald.jpg", "desc": "Round green emeralds held in a beaded gold halo. Small, bright and easy to wear every day."},
  {"id": "plain-gold-bangles-set", "name": "Plain gold bangles (set of 4)", "cat": "bangles", "type": "BANGLES", "purity": "22K (916)", "grams": 39.6, "making": "7%", "huid": "A23814", "tag": "BESTSELLER", "order": 3, "img": "/img/b-plain4.jpg", "desc": "Four smooth, polished bangles to wear every day. The lowest making charge in our store, as they are made in-house."},
  {"id": "nakshi-lakshmi-kada", "name": "Nakshi Lakshmi kada", "cat": "bangles", "type": "KADA", "purity": "22K (916)", "grams": 52.3, "making": "15%", "huid": "AF64D6", "tag": "NEW", "order": 8, "img": "/img/b-nakshi.jpg", "desc": "A wide kada with Goddess Lakshmi and floral nakshi work carved by hand. A statement piece for brides and their mothers."},
  {"id": "filigree-kada-pair", "name": "Filigree kada pair", "cat": "bangles", "type": "KADA", "purity": "22K (916)", "grams": 42.5, "making": "13%", "huid": "A886CC", "order": 13, "img": "/img/kada.jpg", "desc": "A pair of openable kadas with fine filigree vines, made the traditional way by hand. Available in sizes 2.4 to 2.8, with a secure screw lock."},
  {"id": "mens-curb-bracelet", "name": "Men's curb bracelet", "cat": "bangles", "type": "MEN · BRACELET", "purity": "22K (916)", "grams": 24.7, "making": "8%", "huid": "A70D92", "order": 18, "img": "/img/bracelet.jpg", "desc": "A bold curb-link bracelet with a box clasp and safety lock. A favourite gift for grooms, fathers and brothers."},
  {"id": "ruby-flower-bangles", "name": "Ruby flower bangles", "cat": "bangles", "type": "BANGLES", "purity": "22K (916)", "grams": 34.8, "making": "12%", "huid": "AA68DE", "order": 23, "img": "/img/b-ruby.jpg", "desc": "A pair of bangles set all around with small ruby flowers. Wear them alone or between plain bangles."},
  {"id": "diamond-tennis-bracelet", "name": "Diamond tennis bracelet", "cat": "bangles", "type": "DIAMOND", "purity": "18K · diamonds", "grams": 9.6, "making": "15%", "huid": "A277AD", "order": 28, "img": "/img/b-tennis.jpg", "desc": "A single line of round diamonds in 18K gold with a box clasp and safety catch. A classic anniversary gift."},
  {"id": "charm-chain-bracelet", "name": "Charm chain bracelet", "cat": "bangles", "type": "BRACELET", "purity": "22K (916)", "grams": 4.9, "making": "9%", "huid": "AB1F2E", "order": 33, "img": "/img/b-charm.jpg", "desc": "A fine chain bracelet with small heart and flower charms. Light, playful and adjustable in length."},
  {"id": "baby-nazariya-bangles", "name": "Baby nazariya bangles", "cat": "bangles", "type": "KIDS", "purity": "22K (916)", "grams": 6.2, "making": "8%", "huid": "A71D2F", "order": 38, "img": "/img/b-baby.jpg", "desc": "Small gold bangles with black nazariya beads to keep away the evil eye. A traditional gift for a new baby."},
  {"id": "rose-gold-line-bracelet", "name": "Rose gold line bracelet", "cat": "bangles", "type": "BRACELET", "purity": "18K rose · diamonds", "grams": 7.1, "making": "14%", "huid": "A5E154", "order": 43, "img": "/img/b-rosegold.jpg", "desc": "A slim rose gold bracelet with a single row of small diamonds. Modern and minimal for everyday wear."},
  {"id": "lion-head-kada", "name": "Lion head kada", "cat": "bangles", "type": "MEN · KADA", "purity": "22K (916)", "grams": 46.8, "making": "11%", "huid": "A6A4EA", "order": 48, "img": "/img/b-menskada.jpg", "desc": "A twisted rope kada with two lion heads at the open ends. Heavy and bold, made for men who like their gold to be seen."},
  {"id": "classic-solitaire-ring", "name": "Classic solitaire ring", "cat": "rings", "type": "DIAMOND", "purity": "18K · 0.50 ct", "grams": 3.9, "making": "15%", "huid": "A3BE62", "tag": "NEW", "order": 4, "img": "/img/ring.jpg", "desc": "A brilliant-cut solitaire held in a six-prong 18K setting. Certified diamond, perfect for engagements and anniversaries. Free resizing within one year."},
  {"id": "couple-band-pair", "name": "Couple band pair", "cat": "rings", "type": "COUPLE", "purity": "22K (916)", "grams": 9.4, "making": "10%", "huid": "A9D8FD", "tag": "BESTSELLER", "order": 9, "img": "/img/r-couple.jpg", "desc": "A matching pair of wedding bands: a wider plain band for him and a slimmer band with a small diamond for her."},
  {"id": "mens-signet-ring", "name": "Men's signet ring", "cat": "rings", "type": "MEN", "purity": "22K (916)", "grams": 8.6, "making": "9%", "huid": "ACA094", "order": 14, "img": "/img/r-signet.jpg", "desc": "A square-top signet ring with a brushed finish. We can engrave initials on top at no extra cost."},
  {"id": "flower-cocktail-ring", "name": "Flower cocktail ring", "cat": "rings", "type": "DIAMOND", "purity": "18K · diamonds", "grams": 6.3, "making": "15%", "huid": "AA8EC3", "order": 19, "img": "/img/r-cocktail.jpg", "desc": "A large flower of layered petals, each set with small diamonds. A statement ring for parties and receptions."},
  {"id": "ruby-beaded-ring", "name": "Ruby beaded ring", "cat": "rings", "type": "RUBY", "purity": "22K · ruby", "grams": 4.2, "making": "11%", "huid": "ACB387", "order": 24, "img": "/img/r-ruby.jpg", "desc": "An oval ruby surrounded by small gold beads. A classic ring that suits every age."},
  {"id": "emerald-halo-ring", "name": "Emerald halo ring", "cat": "rings", "type": "EMERALD", "purity": "22K · emerald", "grams": 4.8, "making": "13%", "huid": "A3E4AA", "order": 29, "img": "/img/r-emerald.jpg", "desc": "A square emerald with a thin halo of small diamonds. Rich green with a little sparkle."},
  {"id": "navratna-ring", "name": "Navratna ring", "cat": "rings", "type": "NAVRATNA", "purity": "22K · 9 stones", "grams": 5.6, "making": "12%", "huid": "AD29C0", "order": 34, "img": "/img/r-navratna.jpg", "desc": "Nine stones for the nine planets, set in a flower pattern. A traditional ring many families wear for good fortune."},
  {"id": "peacock-enamel-ring", "name": "Peacock enamel ring", "cat": "rings", "type": "LADIES", "purity": "22K (916)", "grams": 3.7, "making": "12%", "huid": "A61B41", "order": 39, "img": "/img/r-peacock.jpg", "desc": "A slim peacock with blue and green enamel feathers that wraps along the finger. Light and full of colour."},
  {"id": "om-gold-ring", "name": "Om gold ring", "cat": "rings", "type": "DAILY WEAR", "purity": "22K (916)", "grams": 3.2, "making": "8%", "huid": "AFA70C", "order": 44, "img": "/img/r-om.jpg", "desc": "A simple gold ring with a raised Om on top. A meaningful everyday ring for men and women."},
  {"id": "pukhraj-mens-ring", "name": "Men's pukhraj ring", "cat": "rings", "type": "MEN · GEMSTONE", "purity": "22K · yellow sapphire", "grams": 9.8, "making": "10%", "huid": "ADE0A0", "order": 49, "img": "/img/r-pukhraj.jpg", "desc": "A large yellow sapphire (pukhraj) in a bold gold setting with textured sides. Stone certificate available on request."},
  {"id": "ghungroo-silver-payal", "name": "Ghungroo silver payal", "cat": "silver", "type": "ANKLETS", "purity": "925 silver", "grams": 62.0, "making": "₹1,200 flat", "huid": "Silver hallmark", "tag": "BESTSELLER", "order": 5, "img": "/img/payal.jpg", "desc": "A pair of sterling silver anklets with tiny ghungroo bells and a hook clasp. Each pair is checked for smooth edges so it never catches on clothes."},
  {"id": "silver-puja-thali", "name": "Silver puja thali set", "cat": "silver", "type": "POOJA ITEMS", "purity": "925 silver", "grams": 185.0, "making": "₹2,800 flat", "huid": "Silver hallmark", "tag": "NEW", "order": 10, "img": "/img/s-thali.jpg", "desc": "An engraved silver plate with a diya, kumkum bowl, bell and spoon. A complete set for daily puja or a wedding gift."},
  {"id": "hammered-silver-kada", "name": "Hammered silver kada", "cat": "silver", "type": "MEN · KADA", "purity": "925 silver", "grams": 58.0, "making": "₹900 flat", "huid": "Silver hallmark", "order": 15, "img": "/img/s-kada.jpg", "desc": "A thick open kada with a hand-hammered finish that catches the light. Easy to slip on and off."},
  {"id": "flower-toe-rings", "name": "Flower toe rings (bichiya)", "cat": "silver", "type": "TOE RINGS", "purity": "925 silver", "grams": 6.5, "making": "₹250 flat", "huid": "Silver hallmark", "order": 20, "img": "/img/s-toerings.jpg", "desc": "A pair of adjustable bichiya with a small flower and beaded edges. Comfortable for everyday wear."},
  {"id": "lakshmi-silver-coin", "name": "Lakshmi silver coin (20 g)", "cat": "silver", "type": "COIN", "purity": "999 silver", "grams": 20.0, "making": "₹150 flat", "huid": "Silver hallmark", "order": 25, "img": "/img/s-coin.jpg", "desc": "A 999 pure silver coin with Goddess Lakshmi. Bought most on Dhanteras and Diwali, and as a return gift."},
  {"id": "baby-silver-bangles", "name": "Baby silver bangles", "cat": "silver", "type": "KIDS", "purity": "925 silver", "grams": 14.0, "making": "₹400 flat", "huid": "Silver hallmark", "order": 30, "img": "/img/s-babybangles.jpg", "desc": "Small silver bangles with tiny bells for babies and toddlers. Rounded edges, safe for soft skin."},
  {"id": "oxidised-silver-jhumkas", "name": "Oxidised silver jhumkas", "cat": "silver", "type": "EARRINGS", "purity": "925 silver", "grams": 18.5, "making": "₹600 flat", "huid": "Silver hallmark", "order": 35, "img": "/img/s-oxjhumka.jpg", "desc": "Dark oxidised jhumkas with tribal patterns and a bead fringe. Perfect with cotton sarees and kurtas."},
  {"id": "silver-rope-chain", "name": "Silver rope chain", "cat": "silver", "type": "MEN · CHAIN", "purity": "925 silver", "grams": 32.0, "making": "₹700 flat", "huid": "Silver hallmark", "order": 40, "img": "/img/s-chain.jpg", "desc": "A twisted rope chain, 22 inches long, with a lobster clasp. Strong enough for everyday wear."},
  {"id": "lotus-silver-diya-pair", "name": "Lotus silver diya pair", "cat": "silver", "type": "POOJA ITEMS", "purity": "925 silver", "grams": 96.0, "making": "₹1,500 flat", "huid": "Silver hallmark", "order": 45, "img": "/img/s-diya.jpg", "desc": "A pair of diyas shaped like open lotus flowers. Use them every day or gift them at Diwali."},
  {"id": "silver-ganesha-idol", "name": "Silver Ganesha idol", "cat": "silver", "type": "IDOL", "purity": "925 silver", "grams": 120.0, "making": "₹2,200 flat", "huid": "Silver hallmark", "order": 50, "img": "/img/s-ganesha.jpg", "desc": "A finely detailed Ganesha seated on a lotus base, about 4 inches tall. A blessing for a new home or office."},
];

export const byOrder = () => [...PRODUCTS].sort((a, b) => a.order - b.order);

export const CATEGORIES: Category[] = ['necklaces', 'earrings', 'bangles', 'rings', 'silver'];
export const CAT_LABEL: Record<Category, string> = { necklaces: 'Necklaces', earrings: 'Earrings', bangles: 'Bangles & Bracelets', rings: 'Rings', silver: 'Silver' };
export const CAT_IMG: Record<Category, string> = { necklaces: '/img/choker.jpg', earrings: '/img/jhumka.jpg', bangles: '/img/kada.jpg', rings: '/img/ring.jpg', silver: '/img/s-thali.jpg' };

export const metaLine = (p: Product) => `${p.type} · ${p.purity.split(' ')[0]}`;
export const designCode = (p: Product) => 'AJ-' + String(PRODUCTS.indexOf(p) + 101);

export const matchesSearch = (p: Product, q: string) => {
  const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return true;
  const hay = (' ' + [p.name, p.type, CAT_LABEL[p.cat], p.purity, p.purity.includes('silver') ? 'silver' : 'gold'].join(' ')).toLowerCase().replace(/[^a-z0-9]+/g, ' ');
  return words.every((w) => hay.includes(' ' + w.replace(/[^a-z0-9]/g, '')));
};

export type FaqTopic = 'Gold & purity' | 'Prices' | 'Orders' | 'Exchange';
export const FAQS: { topic: FaqTopic; q: string; a: string }[] = [
  { topic: 'Gold & purity', q: 'Is your gold BIS hallmarked?', a: 'Yes. Every gold piece carries the BIS mark, its purity grade (such as 22K916) and a 6-character HUID. You can check the HUID yourself on the free BIS CARE app before you pay.' },
  { topic: 'Gold & purity', q: 'What is the difference between 22K and 18K?', a: '22K is 91.6% pure gold and is used for most traditional jewellery. 18K is 75% gold and is stronger, so it is used for diamond and stone settings.' },
  { topic: 'Prices', q: 'How are prices decided?', a: "Price = today's gold rate × weight + making charge + 3% GST. Your bill shows each part separately, so there are no hidden charges." },
  { topic: 'Prices', q: 'Why is the price not shown online?', a: 'Gold rates change every day. Send us the design name on WhatsApp and we reply with the exact price for today.' },
  { topic: 'Orders', q: 'Can I reserve a design I saw here?', a: 'Yes. Share the design name on WhatsApp, and we keep it aside for up to 3 days so you can come and try it on.' },
  { topic: 'Orders', q: 'Do you make custom designs?', a: 'Yes. Send a photo or sketch. We share a drawing and an estimate, and most custom pieces are ready in 15 to 20 days.' },
  { topic: 'Exchange', q: 'Do you exchange old gold?', a: "Yes. We test your old gold free in front of you and exchange it at today's rate against any new piece." },
  { topic: 'Exchange', q: 'Is cleaning really free?', a: 'Yes, for life, for any piece bought from us. Most pieces are cleaned and polished while you wait.' },
];

// Monday first. Times in 24h minutes for the open-now badge.
export const HOURS: { day: string; label: string; open?: number; close?: number }[] = [
  { day: 'Monday', label: '10:30 AM – 8:30 PM', open: 630, close: 1230 },
  { day: 'Tuesday', label: 'Closed' },
  { day: 'Wednesday', label: '10:30 AM – 8:30 PM', open: 630, close: 1230 },
  { day: 'Thursday', label: '10:30 AM – 8:30 PM', open: 630, close: 1230 },
  { day: 'Friday', label: '10:30 AM – 8:30 PM', open: 630, close: 1230 },
  { day: 'Saturday', label: '10:30 AM – 9:00 PM', open: 630, close: 1260 },
  { day: 'Sunday', label: '11:00 AM – 7:00 PM', open: 660, close: 1140 },
];

export const okPhone = (s: string) => /^[6-9]\d{9}$/.test(s.replace(/\D/g, '').replace(/^91(?=\d{10}$)/, ''));
