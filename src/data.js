// All site content lives here, so updating prices, photos or reviews never means touching layout code.

export const WHATSAPP = '919150403608';
export const PHONES = [
  { tel: '+919150403608', label: '+91 91504 03608' },
  { tel: '+916381852867', label: '+91 63818 52867' },
];
export const INSTAGRAM = 'https://www.instagram.com/time_to_pack_/';
export const MAPS = 'https://maps.app.goo.gl/UYXfHyNgR6NX84L86';
export const ADDRESS = '77 Mariamman Koil Street, Gundu Salai Rd, Karamanikuppam, Puducherry 605005';

// Hero banner carousel slides, shown in this order. `pos` = which part of the photo stays in view when cropped.
export const HERO_SLIDES = [
  { img: 'img/sunsetbeach.webp', alt: 'A big Time To Pack group standing together on the beach at dusk', cap: 'Sunset at the beach', pos: 'center 60%' },
  { img: 'img/harbourboat.webp', alt: 'Travellers smiling on a canopy boat ride past colourful fishing boats', cap: 'Harbour boat ride', pos: 'center 55%' },
  { img: 'img/muralgroup.webp', alt: 'A Time To Pack group seated together in front of a hand-painted mural', cap: 'Group photo stop', pos: 'center 45%' },
  { img: 'img/hearts.webp', alt: 'Friends making heart signs in front of a painted wall in White Town', cap: "Girls' trip, French Quarter", pos: 'center 35%' },
  { img: 'img/auroville.webp', alt: 'The golden Matrimandir dome at Auroville under a cloudy sky', cap: 'Auroville & Matrimandir', pos: 'center 55%' },
];

// reg = regular-day price, peak = Christmas & New Year price. null = not published yet ("Ask for price").
export const PACKAGES = [
  { id: 'pb2', f: 'pondy', k: 'Pondicherry · Bike', t: '2 days / 1 night', reg: null, peak: 3999, inc: ['Room stay & breakfast', 'Bike for the trip', 'Mangrove boating'], xp: 'Free photography & pub entry' },
  { id: 'pb3', f: 'pondy', k: 'Pondicherry · Bike', t: '3 days / 2 nights', reg: null, peak: 4999, inc: ['Room stay & breakfast', 'Bike for the trip', 'Mangrove boating'], xp: 'Free photography & pub entry' },
  { id: 'pc2', f: 'pondy', k: 'Pondicherry · Car', t: '2 days / 1 night', reg: null, peak: 5999, inc: ['Room stay & breakfast', 'Car for the group', 'Mangrove boating'], xp: 'Free photography & pub entry' },
  { id: 'pc3', f: 'pondy', k: 'Pondicherry · Car', t: '3 days / 2 nights', reg: null, peak: 6999, inc: ['Room stay & breakfast', 'Car for the group', 'Mangrove boating'], xp: 'Free photography & pub entry' },
  { id: 'and', f: 'tour', k: 'Andaman', t: '5 days / 4 nights', reg: 32999, peak: null, from: true, inc: ['Emerald beaches & island hops', 'Stays and transfers', 'No visa or passport needed'] },
  { id: 'ker', f: 'tour', k: 'Kerala', t: 'Custom trip', reg: null, peak: null, inc: ['Backwaters & hill stations', 'Stays, transfers, activities', 'Built around your dates'] },
];

export const SEASON_NOTE = {
  reg: 'Regular-day Pondicherry trips start under ₹2,999 per person. Message us with your dates and group size for an exact quote.',
  peak: 'Christmas & New Year is peak season: festival holidays push up hotel and travel costs, so these dates are priced higher than regular days. Book early, as slots fill fast.',
};

// "Our services" section. icon: pondy | globe | plane | group (drawn in Services.jsx)
export const SERVICES = [
  {
    icon: 'pondy', h: 'Pondicherry sightseeing',
    p: 'Our home turf. Local guides who know the right beaches, timings and hidden spots.',
    list: ['White Town & French Quarter walks', 'Beaches, Auroville & Matrimandir', 'Mangrove boating & kayaking', 'Bike or car packages, 2 or 3 days'],
  },
  {
    icon: 'globe', h: 'Domestic & international tours',
    p: 'Beyond Pondy, planned end to end with packages for every budget.',
    list: ['Andaman: beaches & island hops', 'Kerala: backwaters & hill stations', 'Custom trips built around your dates', 'Other destinations on request'],
  },
  {
    icon: 'plane', h: 'Flights, hotels & activities',
    p: 'All the bookings handled by one team, so you know the cost before you go.',
    list: ['Flights and transfers', 'Room stays with breakfast', 'Your vehicle for the trip', 'Boating, kayaking and evenings out'],
  },
  {
    icon: 'group', h: 'Group & celebration trips',
    p: 'Trips sized for your gang, with the extras that make them memorable.',
    list: ['Friends, families & college groups', 'Educational trips', 'Christmas & New Year packages', 'Complimentary trip photography'],
  },
];

// "Rentals & activities" price cards inside Our services.
// price in ₹; from: true shows "from"; unit: optional text after the price.
// icon: bike | car | van | camera | boat | kayak | pottery (drawn in Services.jsx)
export const RENTALS = [
  { icon: 'bike', t: 'Bike rental', price: 500, from: true, unit: '/ day',
    d: 'Ride through White Town, the beaches and Auroville at your own pace. Easy pick-up and drop.' },
  { icon: 'car', t: 'Car rental', price: 350, from: true, unit: '/ hour',
    d: 'A comfortable car for families and small groups. Ideal for a city tour or a quick Auroville run.' },
  { icon: 'van', t: 'Van rental', price: 5000, from: true, unit: '/ day',
    d: 'Room for the whole gang and the luggage. Perfect for group trips, outings and airport runs.' },
  { icon: 'camera', t: 'Photoshoot', price: 1500, unit: '/ hour',
    d: 'Candid and group photos at Pondy\'s most colourful spots, so everyone is in the picture.' },
  { icon: 'boat', t: 'Mangrove boating', price: 400, from: true, unit: '/ ride',
    d: 'A calm boat ride through the green mangrove backwaters. A favourite with every group.' },
  { icon: 'kayak', t: 'Kayaking', price: 700, from: true, unit: '/ ride',
    d: 'Paddle the backwaters yourself. Beginner-friendly, and a fun break from sightseeing.' },
  { icon: 'pottery', t: 'Pottery', price: 200, from: true, unit: '/ session',
    d: 'Get your hands on the clay and shape your own piece. A relaxed, hands-on activity for all ages.' },
];

export const HOW_IT_WORKS = [
  { b: 'Tell us your plan', p: 'Share your dates, group size and the trip you like on WhatsApp or the form.' },
  { b: 'We sort everything', p: 'Stay, vehicle, activities and photos, confirmed with a clear all-in price.' },
  { b: 'Just pack and go', p: 'Turn up and enjoy. A real person is a WhatsApp message away the whole trip.' },
];

export const HIGHLIGHTS = [
  { b: '4.9 ★ Google', s: 'from 45 traveller reviews' },
  { b: 'Under ₹2,999', s: 'per person on regular days in Pondy' },
  { b: 'Bike or car', s: 'packages with vehicle included' },
  { b: 'Pondy to Andaman', s: 'domestic & international tours' },
];

export const EXPERIENCES = [
  { img: 'img/mangrove.webp', b: 'Mangrove boating', s: 'Quiet backwaters, included in every Pondy package' },
  { img: 'img/kayak.webp', b: 'Kayaking', s: 'Paddle out at golden hour' },
  { img: 'img/auroville.webp', b: 'Auroville & Matrimandir', s: 'The golden dome and its calm', pos: 'center 45%' },
  { img: 'img/heritage.webp', b: 'White Town walks', s: 'French streets, cafés and colour' },
  { img: 'img/groupphoto.webp', b: 'Trip photography', s: "Complimentary, so nobody's left out" },
];

export const GALLERY = [
  { img: 'img/sunsetbeach.webp', alt: 'A big Time To Pack group on the beach at dusk', cap: 'Sunset at the beach' },
  { img: 'img/hearts.webp', alt: 'Friends making heart signs in front of a painted wall in White Town', cap: 'Hearts in White Town' },
  { img: 'img/pedalboat.webp', alt: 'Travellers in life jackets on a pedal boat among palm trees', cap: 'Boating in the backwaters' },
  { img: 'img/boysgang.webp', alt: 'A group of friends posing on a French Quarter street', cap: "Boys' trip, French Quarter" },
  { img: 'img/harbourboat.webp', alt: 'Group on a boat ride past colourful fishing boats', cap: 'Harbour boat ride' },
  { img: 'img/girlsyellow.webp', alt: 'Friends in summer dresses against a yellow heritage wall', cap: "Girls' trip, White Town" },
  { img: 'img/muralgroup.webp', alt: 'Group seated in front of a hand-painted mural', cap: 'Group photo stop' },
  { img: 'img/beach.webp', alt: 'Group celebrating on the Pondicherry seafront', cap: 'Rock Beach, Pondicherry' },
  { img: 'img/whitetown.webp', alt: 'Travellers posing in White Town', cap: 'White Town café stop' },
  { img: 'img/mangrove.webp', alt: 'Friends on a mangrove boat', cap: 'Mangrove boating' },
  { img: 'img/bougainvillea.webp', alt: 'Traveller under bougainvillea in the French Quarter', cap: 'French Quarter colours' },
  { img: 'img/streetwalk.webp', alt: 'Friends walking down a tree-lined Pondicherry street', cap: 'Exploring the streets' },
  { img: 'img/heritage.webp', alt: 'Traveller outside a yellow heritage building', cap: 'Heritage town photo walk' },
];

export const VIDEOS = [
  { url: 'https://www.instagram.com/p/Dg1TKgfoISD/', img: 'img/v-pondy.webp', alt: 'Pondicherry by boat video cover', b: 'Pondicherry by boat', s: 'Sunset ride on the backwaters' },
  { url: 'https://www.instagram.com/p/DgUwcU1SdrD/', img: 'img/v-mangrove.webp', alt: 'Mangrove boating video cover', b: 'Mangrove boating', s: 'A college group out on the mangroves' },
  { url: 'https://www.instagram.com/reel/DSAiOk1EiV5/', img: 'img/v-girls.webp', alt: 'Girls just wanna have fun video cover', b: 'Girls just wanna have fun', s: 'Beaches, cafés, shopping streets, night vibes' },
  { url: 'https://www.instagram.com/reel/DO5we72Evkk/', img: 'img/v-bus.webp', alt: 'Pure vibes on the road video cover', b: 'Pure vibes on the road', s: 'The party starts on the bus' },
  { url: 'https://www.instagram.com/reel/DNlJcSQz_qb/', img: 'img/v-munnar.webp', alt: 'Munnar jeep safari video cover', b: 'Munnar jeep safari', s: 'Off-road, tents and a campfire' },
];

// photo: the reviewer's Google profile picture (right-click their photo on Google Maps > Copy image address).
// Leave it out to show a coloured initial instead, like Google does.
export const REVIEWS = [
  { name: 'Magima Ganesh', photo: 'https://lh3.googleusercontent.com/a-/ALV-UjXPlvhh5949_3KS00oBa9uyQMSVdybDM4wNSx3eRc2ceILQlN4=s96-c',
    q: "We were a group of 9 girls, and we had an absolutely amazing time! Everything planned for us, from the boating and photoshoot to the bike rentals and itinerary, was totally worth every single penny… We'd blindly recommend this agency to anyone planning their next trip." },
  { name: 'K. Sirisha reddy', photo: 'https://lh3.googleusercontent.com/a-/ALV-UjUm3wSvBnz2NJpokJ1jkN0T3doVRJf5M3yhhOf8eHGJ1jc9eXwXaA=s96-c',
    q: 'The package was reasonably priced, and everything was well planned and organized… We were a group of five girls… They made sure we felt safe, comfortable, and well looked after throughout the journey.' },
  { name: 'Mehnaz ks', photo: 'https://lh3.googleusercontent.com/a-/ALV-UjUKMTnYZz0roLiktbO0JgGIim1fm3FS6pk2NRjLHXzgSR6BeGWU=s96-c',
    q: 'They took care of everything we needed and made sure we were comfortable throughout the trip. The guides were very friendly, polite, and well-behaved… The best part was that the package was very budget-friendly without compromising on quality.' },
  { name: 'Shijil Joseph', photo: 'https://lh3.googleusercontent.com/a-/ALV-UjWes29Ja_66yTjZgftAcfuGG27fIP5K5nhz5vowDpPw1XuUY-s4DQ=s96-c',
    q: 'We had a wonderful and memorable experience on our Pondicherry trip with Time To Pack! Everything was well organised, and the overall arrangements made our journey smooth and enjoyable… Highly recommended!' },
  { name: 'saravana kumar', photo: 'https://lh3.googleusercontent.com/a-/ALV-UjVwzkxO2wgMkXra0ED_R8ruvthJ7N13egJDHJ-pc0zNWAIqLjHU=s96-c',
    q: 'We had a wonderful 3 Days / 2 Nights family trip to Pondicherry with my wife and son! The overall trip planning, coordination, and execution were very good… Thank you for making our 3-day, 2-night family getaway memorable!' },
  { name: 'Nachikavaruni.m', photo: 'https://lh3.googleusercontent.com/a-/ALV-UjWDwIpuL5k91azSnP1764njQ_Ej2nIc_fivlCfKaq5udLna1VNb=s96-c',
    q: 'We had a wonderful experience with this Pondicherry trip package. The entire journey was well-organized, smooth, and comfortable from start to finish… Overall, the trip was handled excellently and was truly worth the money.' },
];

export const WHY = [
  { b: 'Clear, all-in prices', p: 'Stay, breakfast, vehicle and boating are in the package price, so you know the cost before you go.' },
  { b: 'Local specialists', p: 'Pondicherry is home. We know the right beaches, timings and hidden spots.' },
  { b: 'Your pick of ride', p: 'Choose bikes for freedom or a car for comfort. Both packages come in 2-day and 3-day options.' },
  { b: 'Extras that matter', p: 'Complimentary photography and pub entry on Pondicherry Christmas & New Year packages.' },
  { b: 'Beyond Pondy', p: 'Kerala, Andaman and more, with flights and hotels handled by one team.' },
  { b: 'Talk to a real person', p: 'Plan everything over WhatsApp, quickly, in your language.' },
];

export const FAQ = [
  { q: "What's included in a Pondicherry package?", a: 'Breakfast, room stay, your vehicle (bike or car) and mangrove boating. Christmas & New Year packages also include complimentary photography and pub entry.', open: true },
  { q: 'Why do Christmas & New Year trips cost more?', a: "Late December is Pondicherry's peak season. With festival holidays, hotels and vehicles are in high demand and cost more, so our Christmas & New Year packages are priced higher than regular days. Book early to lock in your dates." },
  { q: 'Is there a minimum group size?', a: 'Yes. Pondicherry bike and car packages need at least 4 people.' },
  { q: 'Do you do trips outside Pondicherry?', a: 'Yes, both domestic and international. Kerala and Andaman are popular, and we can plan other destinations on request.' },
  { q: 'How do I book?', a: "Send us your dates, group size and package using the form below, or message us on WhatsApp. We'll confirm availability and the details." },
];
