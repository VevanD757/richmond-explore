/* Sample data for Richmond Explore.
   Locations are real Richmond, BC places; listings, people and reports are demo content. */

window.RX = window.RX || {};

RX.PEOPLE = [
  { name: 'Elizabeth', av: 'a1' }, { name: 'Mei', av: 'a2' }, { name: 'Jason', av: 'a3' },
  { name: 'Raj', av: 'a4' }, { name: 'Sofia', av: 'a5' }, { name: 'Daniel', av: 'a6' },
  { name: 'Priya', av: 'a7' }, { name: 'Kevin', av: 'a8' }, { name: 'Grace', av: 'a9' },
  { name: 'Marcus', av: 'a10' }, { name: 'Aisha', av: 'a11' }, { name: 'Tom', av: 'a12' },
  { name: 'Lina', av: 'a13' }, { name: 'Alex', av: 'a14' }, { name: 'Hana', av: 'a15' },
  { name: 'Arjun', av: 'a16' }
];

RX.CATS = [
  { id: 'all', label: 'All' },
  { id: 'live', label: 'Live' },
  { id: 'quest', label: 'Quests', icon: 'target', word: 'Challenge' },
  { id: 'volunteer', label: 'Volunteer', icon: 'volunteer', word: 'Volunteer' },
  { id: 'jobs', label: 'Jobs', icon: 'job', word: 'Job' },
  { id: 'events', label: 'Events', icon: 'event', word: 'Event' },
  { id: 'youth', label: 'Youth', icon: 'learn', word: 'Youth' },
  { id: 'sports', label: 'Sports', icon: 'sports', word: 'Sports' },
  { id: 'arts', label: 'Arts', icon: 'arts', word: 'Arts & Culture' },
  { id: 'outdoors', label: 'Outdoors', icon: 'park', word: 'Outdoors' },
  { id: 'seniors', label: 'Seniors', icon: 'heart', word: 'Seniors' },
  { id: 'reports', label: 'Reports' }
];

/* d = days from today, s/e = start/end time ("anytime" items are always live) */
RX.OPPS = [
  // ---------- Quests / challenges ----------
  { id: 'coffee', cat: 'quest', icon: 'target', title: 'Coffee Explorer: Discover Your Next Favorite Spot', short: 'Coffee Explorer: Discover Your...',
    place: 'City Centre cafés', lat: 49.1688, lng: -123.1372, anytime: true, xp: 120, gold: 65, going: 23, by: 0, featured: true, zone: 260, beam: true,
    desc: 'Explore top-rated coffee places nearby right from the map. Complete simple check-in challenges at selected local cafés. Taste new drinks and earn +120 XP along with +65 Gold. Join 20+ other explorers on this coffee hunt. Share your favorite spots with friends to boost your progress together. Tap start and unlock your next favorite spot!' },
  { id: 'heritage', cat: 'quest', icon: 'target', title: 'Steveston Heritage Trail Hunt', place: 'Steveston Village', lat: 49.1252, lng: -123.1838, anytime: true,
    xp: 150, gold: 80, going: 41, by: 8, featured: true, zone: 300, beam: true,
    desc: 'Follow the boardwalk from the Gulf of Georgia Cannery to Britannia Shipyards and check in at 6 historic stops. Answer a quick question at each one to collect a heritage stamp. Finish all six to earn the Village Historian badge.' },
  { id: 'dumpling', cat: 'quest', icon: 'food', title: 'Dumpling Trail Taste Quest', place: 'Alexandra Rd "Food Street"', lat: 49.1815, lng: -123.1330, anytime: true,
    xp: 100, gold: 50, going: 58, by: 1, featured: true,
    desc: 'Richmond is famous for its Asian food scene. Try dumplings at any 4 participating restaurants along the trail, snap a photo of each, and rate your favourite. Bring friends — group check-ins earn bonus Gold.' },
  { id: 'dyke', cat: 'quest', icon: 'park', title: 'West Dyke Trail 10K Walk', place: 'West Dyke Trail', lat: 49.1520, lng: -123.1985, anytime: true,
    xp: 140, gold: 70, going: 19, by: 9,
    desc: 'Walk or run the 10 km out-and-back along the West Dyke with views of the Strait of Georgia and the North Shore mountains. GPS check-in at the Terra Nova and Garry Point ends completes the quest.' },
  { id: 'kite', cat: 'quest', icon: 'sparkles', title: 'Garry Point Sunset Kite Quest', place: 'Garry Point Park', lat: 49.1240, lng: -123.1950, anytime: true,
    xp: 80, gold: 40, going: 12, by: 4, zone: 220,
    desc: 'Garry Point is one of the best kite-flying spots in Metro Vancouver. Fly a kite (or watch the pros), catch the sunset over the water and post a photo to finish the quest.' },
  { id: 'libpass', cat: 'quest', icon: 'library', title: 'Library Passport: Visit All 4 Branches', place: 'Brighouse Library', lat: 49.1662, lng: -123.1398, anytime: true,
    xp: 90, gold: 45, going: 31, by: 12,
    desc: 'Get your passport stamped at Brighouse, Cambie, Ironwood and Steveston branches of the Richmond Public Library. Borrow one item at each stop to earn the Bookworm badge.' },

  // ---------- Volunteer ----------
  { id: 'foodbank', cat: 'volunteer', icon: 'volunteer', title: 'Food Bank Sorting Shift', place: 'Richmond Food Bank, Cedarbridge Way', lat: 49.1762, lng: -123.1445,
    d: 1, s: '09:00', e: '12:00', xp: 110, gold: 55, going: 14, by: 10,
    desc: 'Help sort and pack donated groceries for Richmond families. No experience needed — closed-toe shoes required. Volunteers 14+ welcome; youth under 16 with a guardian.' },
  { id: 'litter', cat: 'volunteer', icon: 'dumping', title: 'Minoru Park Litter Pick-Up Crew', place: 'Minoru Park', lat: 49.1655, lng: -123.1430,
    d: 2, s: '10:00', e: '12:00', xp: 90, gold: 40, going: 26, by: 2, zone: 240,
    desc: 'Join neighbours for a morning clean-up around Minoru Lakes and the sports fields. Gloves, grabbers and bags provided. Meet at the Minoru Pavilion.' },
  { id: 'bog', cat: 'volunteer', icon: 'garden', title: 'Garden City Lands Bog Restoration', place: 'Garden City Lands', lat: 49.1730, lng: -123.1180,
    d: 6, s: '09:30', e: '13:00', xp: 130, gold: 60, going: 18, by: 6, zone: 380,
    desc: 'Remove invasive plants and help restore native bog habitat on the Garden City Lands. Great for students needing volunteer hours. Wear boots — it can get muddy!' },
  { id: 'techbuddy', cat: 'volunteer', icon: 'volunteer', title: 'Seniors Tech Buddy', place: 'Minoru Centre for Active Living', lat: 49.1649, lng: -123.1411,
    d: 3, s: '13:00', e: '15:00', xp: 100, gold: 50, going: 9, by: 14,
    desc: 'Patient and tech-savvy? Help older adults with phones, tablets, video calls and online safety. One-on-one sessions in a friendly drop-in setting.' },
  { id: 'natureguide', cat: 'volunteer', icon: 'park', title: 'Nature Park Trail Guide', place: 'Richmond Nature Park', lat: 49.1705, lng: -123.0960,
    d: 5, s: '10:00', e: '14:00', xp: 120, gold: 55, going: 7, by: 6, zone: 300,
    desc: 'Lead families along the bog trails, point out wildlife and share facts about this rare raised peat bog. Training provided on your first shift.' },
  { id: 'harvest', cat: 'volunteer', icon: 'garden', title: 'Community Garden Harvest Helpers', place: 'Terra Nova Rural Park', lat: 49.1715, lng: -123.1960,
    d: 4, s: '09:00', e: '11:30', xp: 90, gold: 45, going: 15, by: 12, zone: 260,
    desc: 'Harvest, wash and pack produce at the Terra Nova community gardens — fresh food goes to local meal programs.' },
  { id: 'hampers', cat: 'volunteer', icon: 'volunteer', title: 'Holiday Hamper Packing', place: 'Lansdowne Centre', lat: 49.1760, lng: -123.1340,
    d: 2, s: '17:00', e: '20:00', xp: 110, gold: 60, going: 33, by: 0,
    desc: 'Pack hampers of food and gifts for Richmond families in need. A fun, fast-paced evening shift — bring a friend or your whole team.' },
  { id: 'tutor', cat: 'volunteer', icon: 'learn', title: 'Homework Club Tutor', place: 'Cambie Library', lat: 49.1850, lng: -123.0895,
    d: 1, s: '15:30', e: '17:30', xp: 100, gold: 45, going: 6, by: 11,
    desc: 'Help elementary students with reading and math after school. Volunteers must be 16+ and commit to one afternoon a week.' },
  { id: 'shoreline', cat: 'volunteer', icon: 'water', title: 'Iona Beach Shoreline Cleanup', place: 'Iona Beach Regional Park', lat: 49.2200, lng: -123.2100,
    d: 9, s: '10:00', e: '13:00', xp: 130, gold: 65, going: 22, by: 4,
    desc: 'Clear plastic and debris from the shoreline and log what you find for the national cleanup database. Buses not available — carpools organised in the group chat.' },

  // ---------- Jobs ----------
  { id: 'lifeguard', cat: 'jobs', icon: 'job', title: 'Lifeguard / Swim Instructor', place: 'Watermania', lat: 49.1350, lng: -123.0880, pay: '$24.10/hr',
    d: 12, s: '09:00', e: '17:00', xp: 60, gold: 120, going: 11, by: 3, dateLabel: 'Apply by',
    desc: 'Part-time and casual shifts teaching swim lessons and guarding public swims. NLS and WSI certification required (or in progress). Flexible hours that work around school.' },
  { id: 'camp', cat: 'jobs', icon: 'job', title: 'Day Camp Leader', place: 'City Centre Community Centre', lat: 49.1700, lng: -123.1420, pay: '$19.80/hr',
    d: 14, s: '09:00', e: '17:00', xp: 60, gold: 100, going: 24, by: 5, dateLabel: 'Apply by',
    desc: 'Lead games, crafts and field trips for kids aged 6–12 during school breaks. First Aid an asset. Great first job for students 16+.' },
  { id: 'parkscrew', cat: 'jobs', icon: 'job', title: 'Youth Parks Crew (Seasonal)', place: 'Garden City Community Park', lat: 49.1636, lng: -123.1220, pay: '$21.00/hr',
    d: 20, s: '09:00', e: '17:00', xp: 60, gold: 110, going: 17, by: 9, dateLabel: 'Apply by',
    desc: 'Outdoor work maintaining parks, trails and playgrounds. Ages 16–24. Training and safety gear provided.' },
  { id: 'barista', cat: 'jobs', icon: 'coffee', title: 'Barista — Part Time', place: 'Steveston Village café', lat: 49.1262, lng: -123.1826, pay: '$18.25/hr + tips',
    d: 7, s: '07:00', e: '15:00', xp: 50, gold: 90, going: 8, by: 13, dateLabel: 'Apply by',
    desc: 'Friendly local café looking for a weekend barista. Experience is a plus but we will train the right person.' },
  { id: 'aberdeen', cat: 'jobs', icon: 'job', title: 'Customer Service Associate', place: 'Aberdeen Centre', lat: 49.1843, lng: -123.1335, pay: '$19.50/hr',
    d: 10, s: '10:00', e: '19:00', xp: 50, gold: 90, going: 13, by: 1, dateLabel: 'Apply by',
    desc: 'Guest services role at the information desk. English plus Cantonese or Mandarin is an asset.' },
  { id: 'page', cat: 'jobs', icon: 'library', title: 'Library Page (Part Time)', place: 'Brighouse Library', lat: 49.1667, lng: -123.1390, pay: '$18.40/hr',
    d: 9, s: '16:00', e: '20:00', xp: 50, gold: 80, going: 5, by: 12, dateLabel: 'Apply by',
    desc: 'Shelve books, tidy collections and help patrons find items. Evenings and weekends; ideal for high school students.' },
  { id: 'rink', cat: 'jobs', icon: 'hockey', title: 'Ice Rink Attendant', place: 'Richmond Ice Centre', lat: 49.1365, lng: -123.0860, pay: '$20.15/hr',
    d: 11, s: '06:00', e: '22:00', xp: 50, gold: 95, going: 4, by: 3, dateLabel: 'Apply by',
    desc: 'Help run public skates, assist with skate rentals and keep the arena safe and welcoming.' },
  { id: 'retail', cat: 'jobs', icon: 'cart', title: 'Retail Sales Associate', place: 'CF Richmond Centre', lat: 49.1680, lng: -123.1380, pay: '$18.50/hr',
    d: 6, s: '10:00', e: '21:00', xp: 50, gold: 85, going: 20, by: 7, dateLabel: 'Apply by',
    desc: 'Several stores hiring for the busy season. Bring your resume to the guest services kiosk — on-the-spot interviews this week.' },
  { id: 'warehouse', cat: 'jobs', icon: 'job', title: 'Warehouse Associate', place: 'Sea Island / YVR area', lat: 49.1930, lng: -123.1720, pay: '$22.00/hr',
    d: 15, s: '06:00', e: '14:30', xp: 50, gold: 110, going: 9, by: 15, dateLabel: 'Apply by',
    desc: 'Full-time day shift handling air cargo. Forklift certification an asset; training available.' },
  { id: 'coop', cat: 'jobs', icon: 'learn', title: 'Junior Web Developer Co-op', place: 'Kwantlen Polytechnic — Richmond', lat: 49.1732, lng: -123.1330, pay: '$23.00/hr',
    d: 18, s: '09:00', e: '17:00', xp: 70, gold: 120, going: 12, by: 6, dateLabel: 'Apply by',
    desc: '4-month co-op building websites for local non-profits. HTML, CSS and JavaScript basics required.' },

  // ---------- Events ----------
  { id: 'riverrock', cat: 'events', icon: 'mic', title: 'Live at River Rock: Indie Night', short: 'Live at River Rock - Indie Night 20th Anniversar...',
    place: 'River Rock Show Theatre', lat: 49.1958, lng: -123.1268, d: 0, s: '19:30', e: '23:00', xp: 70, gold: 35, going: 5, by: 3, featured: true, venue: true,
    desc: 'An evening of local indie bands celebrating 20 years of live music in Richmond. All ages show until 9 PM, 19+ after. Doors at 7 PM.' },
  { id: 'nightmarket', cat: 'events', icon: 'ferris', title: 'Night Market: Food & Lights', place: 'Richmond Night Market, River Rd', lat: 49.1938, lng: -123.1240,
    d: 0, s: '17:00', e: '23:59', xp: 80, gold: 40, going: 98, by: 1, featured: true,
    desc: 'Hundreds of food stalls, games and light installations. Check in at 3 food stalls to complete the mini-quest and earn bonus Gold.' },
  { id: 'farmers', cat: 'events', icon: 'garden', title: 'Steveston Farmers & Artisans Market', place: 'Steveston Community Centre', lat: 49.1275, lng: -123.1815,
    d: 2, s: '10:00', e: '15:00', xp: 50, gold: 25, going: 37, by: 14,
    desc: 'Local farmers, bakers and makers in the heart of Steveston. Bring a reusable bag!' },
  { id: 'movie', cat: 'events', icon: 'sparkles', title: 'Family Movie Night', place: 'Thompson Community Park', lat: 49.1632, lng: -123.1665,
    d: 3, s: '18:30', e: '21:00', xp: 40, gold: 20, going: 44, by: 4,
    desc: 'Free family movie on the big screen. Bring blankets and lawn chairs — popcorn by donation to the youth council.' },
  { id: 'concert', cat: 'events', icon: 'music', title: 'Plaza Concert Series', place: 'Richmond Cultural Centre Plaza', lat: 49.1655, lng: -123.1407,
    d: 1, s: '12:00', e: '13:30', xp: 40, gold: 20, going: 29, by: 8,
    desc: 'Lunchtime live music outside the Cultural Centre featuring local musicians. Free.' },
  { id: 'lantern', cat: 'events', icon: 'sparkles', title: 'Lantern Walk at Minoru Lakes', place: 'Minoru Lakes', lat: 49.1668, lng: -123.1448,
    d: 5, s: '18:00', e: '20:30', xp: 60, gold: 30, going: 64, by: 1,
    desc: 'Make a lantern at the craft tent, then join a glowing evening walk around Minoru Lakes. Lanterns are free while supplies last.' },
  { id: 'blockparty', cat: 'events', icon: 'event', title: 'South Arm Block Party', place: 'South Arm Park', lat: 49.1410, lng: -123.1150,
    d: 8, s: '12:00', e: '16:00', xp: 50, gold: 25, going: 51, by: 10,
    desc: 'Meet your neighbours! Bouncy castle, food trucks, local performers and info booths from community groups.' },
  { id: 'maritime', cat: 'events', icon: 'boat', title: 'Shipyards Maritime Day', place: 'Britannia Shipyards', lat: 49.1220, lng: -123.1710,
    d: 13, s: '11:00', e: '17:00', xp: 60, gold: 30, going: 27, by: 8,
    desc: 'Wooden boats, rope-making demos, live music and heritage tours at the historic shipyards.' },

  // ---------- Youth ----------
  { id: 'leadership', cat: 'youth', icon: 'learn', title: 'Youth Leadership Program', place: 'Cambie Community Centre', lat: 49.1846, lng: -123.0918,
    d: 4, s: '18:00', e: '20:00', xp: 120, gold: 50, going: 16, by: 5,
    desc: 'Ages 13–18. Plan real community events, build your resume and earn volunteer hours. Free to join.' },
  { id: 'teennight', cat: 'youth', icon: 'sports', title: 'Teen Night: Games & Pizza', place: 'Thompson Community Centre', lat: 49.1626, lng: -123.1645,
    d: 0, s: '18:00', e: '21:00', xp: 50, gold: 25, going: 21, by: 13,
    desc: 'Video games, board games, ping pong and free pizza. Drop in — ages 12–18.' },
  { id: 'coding', cat: 'youth', icon: 'learn', title: 'Youth Coding Club', place: 'Hamilton Community Centre', lat: 49.1735, lng: -122.9800,
    d: 2, s: '16:00', e: '17:30', xp: 80, gold: 35, going: 10, by: 6,
    desc: 'Build games and websites with friends. Laptops provided. No experience needed, ages 10–16.' },
  { id: 'skate', cat: 'youth', icon: 'sports', title: 'Skateboard Clinic', place: 'West Richmond Community Centre', lat: 49.1520, lng: -123.1715,
    d: 6, s: '14:00', e: '16:00', xp: 60, gold: 25, going: 14, by: 7,
    desc: 'Learn the basics or level up your tricks with local coaches. Helmets required — loaners available.' },

  // ---------- Sports ----------
  { id: 'hoops', cat: 'sports', icon: 'sports', title: 'Drop-in Basketball', place: 'Richmond Olympic Oval', lat: 49.1745, lng: -123.1515,
    anytime: true, xp: 40, gold: 20, going: 18, by: 9,
    desc: 'Courts open for drop-in play all day. Pick-up games run every hour — just show up.' },
  { id: 'skating', cat: 'sports', icon: 'hockey', title: 'Public Skate', place: 'Richmond Olympic Oval', lat: 49.1741, lng: -123.1506,
    d: 0, s: '12:00', e: '20:00', xp: 40, gold: 20, going: 35, by: 3,
    desc: 'Skate on the Olympic-sized ice. Skate rentals available. Family-friendly music sessions on weekends.' },
  { id: 'pickleball', cat: 'sports', icon: 'sports', title: 'Pickleball Drop-In', place: 'Minoru Centre for Active Living', lat: 49.1645, lng: -123.1420,
    d: 1, s: '09:00', e: '11:00', xp: 40, gold: 20, going: 22, by: 14,
    desc: 'All skill levels. Paddles and balls available to borrow. Courts rotate every 15 minutes.' },
  { id: 'soccer', cat: 'sports', icon: 'soccer', title: 'Community Soccer League', place: 'King George Park', lat: 49.1680, lng: -123.0912,
    d: 3, s: '18:00', e: '20:00', xp: 60, gold: 25, going: 40, by: 5,
    desc: 'Co-ed recreational league looking for players. Teams formed on the night — all abilities welcome.' },
  { id: 'bikeride', cat: 'sports', icon: 'bike', title: 'Group Ride: Railway Greenway', place: 'Railway Greenway', lat: 49.1500, lng: -123.1630,
    d: 2, s: '09:30', e: '11:30', xp: 70, gold: 30, going: 15, by: 11,
    desc: 'A relaxed 15 km social ride along the Railway Greenway to Steveston and back. Helmets required.' },

  // ---------- Arts ----------
  { id: 'pottery', cat: 'arts', icon: 'arts', title: 'Pottery Studio Open House', place: 'Richmond Arts Centre', lat: 49.1659, lng: -123.1399,
    d: 4, s: '13:00', e: '16:00', xp: 50, gold: 25, going: 19, by: 2,
    desc: 'Try the wheel for free, meet instructors and register for winter classes.' },
  { id: 'gallery', cat: 'arts', icon: 'arts', title: 'Art Gallery Family Sunday', place: 'Richmond Art Gallery', lat: 49.1662, lng: -123.1412,
    d: 1, s: '13:00', e: '16:00', xp: 50, gold: 25, going: 28, by: 12,
    desc: 'Free hands-on art activities for families inspired by the current exhibition.' },
  { id: 'publicart', cat: 'arts', icon: 'arts', title: 'Public Art Walking Tour', place: 'No. 3 Road Art Columns', lat: 49.1705, lng: -123.1366,
    anytime: true, xp: 70, gold: 35, going: 16, by: 8,
    desc: 'Self-guided tour of the public artworks along No. 3 Road and the Canada Line. Scan each piece to unlock its story.' },
  { id: 'openmic', cat: 'arts', icon: 'mic', title: 'Open Mic Night', place: 'Steveston Village', lat: 49.1260, lng: -123.1850,
    d: 0, s: '19:00', e: '22:00', xp: 50, gold: 25, going: 12, by: 13,
    desc: 'Music, poetry and comedy. Sign-up sheet opens at 6:30 PM. All ages until 9 PM.' },

  // ---------- Outdoors ----------
  { id: 'birding', cat: 'outdoors', icon: 'eyes', title: 'Birdwatching at Iona', place: 'Iona Beach Regional Park', lat: 49.2185, lng: -123.2075,
    d: 3, s: '08:00', e: '10:30', xp: 60, gold: 30, going: 11, by: 15,
    desc: 'Guided walk to spot shorebirds and raptors. Binoculars available to borrow.' },
  { id: 'fishing', cat: 'outdoors', icon: 'fishing', title: 'Learn to Fish Clinic', place: 'Steveston Fisherman\'s Wharf', lat: 49.1236, lng: -123.1840,
    d: 7, s: '10:00', e: '12:00', xp: 70, gold: 30, going: 9, by: 9,
    desc: 'Free beginner clinic covering gear, knots and safety. Rods provided. Ages 8+.' },
  { id: 'treeplant', cat: 'outdoors', icon: 'garden', title: 'Tree Planting Day', place: 'McDonald Beach Park', lat: 49.2030, lng: -123.1640,
    d: 10, s: '10:00', e: '13:00', xp: 120, gold: 55, going: 30, by: 6,
    desc: 'Help plant 300 native trees and shrubs along the river. Tools, gloves and snacks provided.' },
  { id: 'blossom', cat: 'outdoors', icon: 'blossom', title: 'Japanese Garden Stroll', place: 'Garry Point — Kuno Garden', lat: 49.1255, lng: -123.1925,
    anytime: true, xp: 40, gold: 20, going: 8, by: 15,
    desc: 'A peaceful self-guided stroll through the Kuno Garden honouring Steveston\'s Japanese-Canadian history.' },

  // ---------- Seniors ----------
  { id: 'taichi', cat: 'seniors', icon: 'lotus', title: 'Tai Chi in the Park', place: 'Minoru Park', lat: 49.1658, lng: -123.1452,
    d: 1, s: '08:30', e: '09:30', xp: 40, gold: 20, going: 25, by: 1,
    desc: 'Gentle morning tai chi led by a certified instructor. All levels welcome, free.' },
  { id: 'coffeechat', cat: 'seniors', icon: 'coffee', title: 'Coffee & Conversation', place: 'Steveston Community Centre', lat: 49.1279, lng: -123.1824,
    d: 2, s: '10:00', e: '11:30', xp: 30, gold: 15, going: 18, by: 14,
    desc: 'Drop in for coffee, cookies and good company. Volunteers on hand to share program info.' },
  { id: 'memory', cat: 'seniors', icon: 'heart', title: 'Memory Café', place: 'Minoru Centre for Active Living', lat: 49.1652, lng: -123.1403,
    d: 5, s: '14:00', e: '15:30', xp: 30, gold: 15, going: 12, by: 0,
    desc: 'A welcoming social space for people living with memory loss and their care partners.' },
  { id: 'chairyoga', cat: 'seniors', icon: 'lotus', title: 'Chair Yoga', place: 'South Arm Community Centre', lat: 49.1406, lng: -123.1162,
    d: 3, s: '10:30', e: '11:30', xp: 30, gold: 15, going: 14, by: 6,
    desc: 'Improve flexibility and balance with seated yoga. Suitable for all mobility levels.' }
];

/* Friends shown on the map ("Elizabeth nearby") */
RX.FRIENDS = [
  { p: 0, lat: 49.1650, lng: -123.1418, note: 'is doing Coffee Explorer' },
  { p: 4, lat: 49.1268, lng: -123.1800, note: 'is on the Heritage Trail Hunt' },
  { p: 10, lat: 49.1820, lng: -123.1318, note: 'is on the Dumpling Trail' }
];

/* Report types — the quick-report grid */
RX.REPORT_TYPES = [
  { id: 'overdose', label: 'Overdose / Drug Use', icon: 'syringe', color: '#ef4444',
    tags: ['Person unresponsive', 'Public drug use', 'Drug dealing', 'Person in distress'] },
  { id: 'needles', label: 'Needles / Drug Debris', icon: 'pill', color: '#f97316',
    tags: ['1–2 needles', 'Many needles', 'Near school / playground', 'Paraphernalia'] },
  { id: 'suspicious', label: 'Suspicious Activity', icon: 'eyes', color: '#f59e0b',
    tags: ['Happening now', 'Vehicle involved', 'Break-in attempt', 'Loitering'] },
  { id: 'vandalism', label: 'Vandalism / Graffiti', icon: 'warning', color: '#eab308',
    tags: ['Graffiti', 'Broken property', 'Bus shelter', 'Park equipment'] },
  { id: 'dumping', label: 'Illegal Dumping', icon: 'dumping', color: '#84cc16',
    tags: ['Furniture', 'Mattress', 'Garbage bags', 'Hazardous items'] },
  { id: 'road', label: 'Road / Sidewalk Hazard', icon: 'construction', color: '#06b6d4',
    tags: ['Pothole', 'Sidewalk damage', 'Debris on road', 'Flooding'] },
  { id: 'light', label: 'Streetlight Out', icon: 'light', color: '#3b82f6',
    tags: ['Completely out', 'Flickering', 'Damaged pole'] },
  { id: 'noise', label: 'Noise', icon: 'noise', color: '#8b5cf6',
    tags: ['Construction', 'Music / party', 'Vehicle', 'Ongoing'] },
  { id: 'animal', label: 'Animal Issue', icon: 'dog', color: '#a16207',
    tags: ['Injured animal', 'Dead animal', 'Off-leash dog', 'Wildlife'] },
  { id: 'other', label: 'Something Else', icon: 'megaphone', color: '#64748b', tags: [] }
];

/* Community reports already on the map (minutes ago) */
RX.SAMPLE_REPORTS = [
  { type: 'needles', lat: 49.1672, lng: -123.1361, addr: '6551 No. 3 Rd (near Brighouse Station)', ago: 18, status: 'Received', tags: ['1–2 needles'] },
  { type: 'overdose', lat: 49.1689, lng: -123.1398, addr: 'Minoru Blvd & Westminster Hwy', ago: 42, status: 'Responded', tags: ['Person in distress'] },
  { type: 'dumping', lat: 49.1545, lng: -123.1290, addr: '8000 block Blundell Rd', ago: 95, status: 'In progress', tags: ['Mattress'] },
  { type: 'vandalism', lat: 49.1752, lng: -123.1372, addr: 'Lansdowne Station bus shelter', ago: 130, status: 'In progress', tags: ['Graffiti', 'Bus shelter'] },
  { type: 'light', lat: 49.1600, lng: -123.1545, addr: 'Granville Ave & No. 2 Rd', ago: 210, status: 'Received', tags: ['Completely out'] },
  { type: 'road', lat: 49.1412, lng: -123.1360, addr: 'Williams Rd & No. 3 Rd', ago: 300, status: 'Scheduled', tags: ['Pothole'] },
  { type: 'suspicious', lat: 49.1268, lng: -123.1795, addr: 'Bayview St parking lot, Steveston', ago: 25, status: 'Received', tags: ['Vehicle involved'] },
  { type: 'needles', lat: 49.1650, lng: -123.1440, addr: 'Minoru Park — playground', ago: 380, status: 'Resolved', tags: ['Near school / playground'] },
  { type: 'dumping', lat: 49.1860, lng: -123.0960, addr: 'Cambie Rd & No. 5 Rd', ago: 520, status: 'Resolved', tags: ['Garbage bags'] },
  { type: 'noise', lat: 49.1815, lng: -123.1335, addr: 'Alexandra Rd', ago: 60, status: 'Received', tags: ['Music / party'] },
  { type: 'animal', lat: 49.1705, lng: -123.1940, addr: 'Terra Nova Rural Park', ago: 160, status: 'In progress', tags: ['Injured animal'] },
  { type: 'road', lat: 49.1755, lng: -123.1150, addr: 'Alderbridge Way & Garden City Rd', ago: 720, status: 'Resolved', tags: ['Debris on road'] },
  { type: 'vandalism', lat: 49.1305, lng: -123.1690, addr: 'Steveston Hwy & No. 1 Rd', ago: 900, status: 'Scheduled', tags: ['Broken property'] },
  { type: 'overdose', lat: 49.1940, lng: -123.1270, addr: 'Bridgeport Station', ago: 240, status: 'Responded', tags: ['Public drug use'] },
  { type: 'light', lat: 49.1500, lng: -123.0915, addr: 'Francis Rd & No. 5 Rd', ago: 1440, status: 'Resolved', tags: ['Flickering'] },
  { type: 'needles', lat: 49.1832, lng: -123.1352, addr: 'Cambie Rd & No. 3 Rd lane', ago: 75, status: 'In progress', tags: ['Paraphernalia'] },
  { type: 'suspicious', lat: 49.1580, lng: -123.1225, addr: 'Garden City Rd & Blundell Rd', ago: 410, status: 'Resolved', tags: ['Loitering'] },
  { type: 'dumping', lat: 49.1340, lng: -123.0975, addr: 'Steveston Hwy & No. 5 Rd', ago: 1100, status: 'In progress', tags: ['Furniture'] },
  { type: 'road', lat: 49.1660, lng: -123.1720, addr: 'Granville Ave & No. 1 Rd', ago: 55, status: 'Received', tags: ['Flooding'] },
  { type: 'other', lat: 49.1720, lng: -123.1500, addr: 'Hollybridge Way', ago: 330, status: 'Received', tags: [] }
];

/* My reports (pre-populated history) */
RX.MY_SAMPLE_REPORTS = [
  { type: 'vandalism', lat: 49.1690, lng: -123.1380, addr: 'Richmond Centre bus loop', ago: 2880, status: 'Resolved', tags: ['Graffiti'], ref: 'RMD-4821', mine: true },
  { type: 'light', lat: 49.1630, lng: -123.1330, addr: 'Granville Ave & Buswell St', ago: 1500, status: 'In progress', tags: ['Completely out'], ref: 'RMD-5307', mine: true }
];

RX.CONTACTS = [
  { label: 'Emergency — Police, Fire, Ambulance', num: '911', icon: 'sos', urgent: true },
  { label: 'Richmond RCMP non-emergency', num: '604-278-1212', icon: 'police' },
  { label: 'City of Richmond (City Hall)', num: '604-276-4000', icon: 'city' },
  { label: 'HealthLink BC — nurse & substance use info', num: '811', icon: 'heart' }
];
