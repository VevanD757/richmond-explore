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
  { id: 'zh', label: 'Chinese-friendly', word: 'Chinese-friendly' },
  { id: 'study', label: 'Study Groups', icon: 'library', word: 'Study Group' },
  { id: 'quest', label: 'Quests', icon: 'target', word: 'Challenge' },
  { id: 'volunteer', label: 'Volunteer', icon: 'volunteer', word: 'Volunteer' },
  { id: 'jobs', label: 'Jobs', icon: 'job', word: 'Job' },
  { id: 'events', label: 'Events', icon: 'event', word: 'Event' },
  { id: 'youth', label: 'Youth', icon: 'learn', word: 'Youth' },
  { id: 'sports', label: 'Sports', icon: 'sports', word: 'Sports' },
  { id: 'arts', label: 'Arts', icon: 'arts', word: 'Arts & Culture' },
  { id: 'outdoors', label: 'Outdoors', icon: 'park', word: 'Outdoors' },
  { id: 'seniors', label: 'Seniors', icon: 'heart', word: 'Seniors' },
  { id: 'safety', label: 'Safety' }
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
  { id: 'dumpling', zh: true, cat: 'quest', icon: 'food', title: 'Dumpling Trail Taste Quest', place: 'Alexandra Rd "Food Street"', lat: 49.1821, lng: -123.1285, anytime: true,
    xp: 100, gold: 50, going: 58, by: 1,
    desc: 'Richmond is famous for its Asian food scene. Try dumplings at any 4 participating restaurants along the trail, snap a photo of each, and rate your favourite. Bring friends — group check-ins earn bonus Gold.' },
  { id: 'dyke', cat: 'quest', icon: 'park', title: 'West Dyke Trail 10K Walk', place: 'West Dyke Trail', lat: 49.15055, lng: -123.19554, anytime: true,
    xp: 140, gold: 70, going: 19, by: 9,
    desc: 'Walk or run the 10 km out-and-back along the West Dyke with views of the Strait of Georgia and the North Shore mountains. GPS check-in at the Terra Nova and Garry Point ends completes the quest.' },
  { id: 'kite', cat: 'quest', icon: 'sparkles', title: 'Garry Point Sunset Kite Quest', place: 'Garry Point Park', lat: 49.1256, lng: -123.19613, anytime: true,
    xp: 80, gold: 40, going: 12, by: 4, zone: 220,
    desc: 'Garry Point is one of the best kite-flying spots in Metro Vancouver. Fly a kite (or watch the pros), catch the sunset over the water and post a photo to finish the quest.' },
  { id: 'libpass', cat: 'quest', icon: 'library', title: 'Library Passport: Visit All 4 Branches', place: 'Brighouse Library', lat: 49.16408, lng: -123.14134, anytime: true,
    xp: 90, gold: 45, going: 31, by: 12,
    desc: 'Get your passport stamped at Brighouse, Cambie, Ironwood and Steveston branches of the Richmond Public Library. Borrow one item at each stop to earn the Bookworm badge.' },

  // ---------- Volunteer ----------
  { id: 'foodbank', cat: 'volunteer', icon: 'volunteer', title: 'Food Bank Sorting Shift', place: 'Richmond Food Bank, Cedarbridge Way', lat: 49.173, lng: -123.14198,
    d: 1, s: '09:00', e: '12:00', xp: 110, gold: 55, going: 14, by: 10,
    desc: 'Help sort and pack donated groceries for Richmond families. No experience needed — closed-toe shoes required. Volunteers 14+ welcome; youth under 16 with a guardian.' },
  { id: 'litter', cat: 'volunteer', icon: 'dumping', title: 'Minoru Park Litter Pick-Up Crew', place: 'Minoru Park', lat: 49.16576, lng: -123.14539,
    d: 2, s: '10:00', e: '12:00', xp: 90, gold: 40, going: 26, by: 2, zone: 240,
    desc: 'Join neighbours for a morning clean-up around Minoru Lakes and the sports fields. Gloves, grabbers and bags provided. Meet at the Minoru Pavilion.' },
  { id: 'bog', cat: 'volunteer', icon: 'garden', title: 'Garden City Lands Bog Restoration', place: 'Garden City Lands', lat: 49.17334, lng: -123.1193,
    d: 6, s: '09:30', e: '13:00', xp: 130, gold: 60, going: 18, by: 6, zone: 380,
    desc: 'Remove invasive plants and help restore native bog habitat on the Garden City Lands. Great for students needing volunteer hours. Wear boots — it can get muddy!' },
  { id: 'techbuddy', cat: 'volunteer', icon: 'volunteer', title: 'Seniors Tech Buddy', place: 'Minoru Centre for Active Living', lat: 49.16366, lng: -123.14565,
    d: 3, s: '13:00', e: '15:00', xp: 100, gold: 50, going: 9, by: 14,
    desc: 'Patient and tech-savvy? Help older adults with phones, tablets, video calls and online safety. One-on-one sessions in a friendly drop-in setting.' },
  { id: 'natureguide', cat: 'volunteer', icon: 'park', title: 'Nature Park Trail Guide', place: 'Richmond Nature Park', lat: 49.17379, lng: -123.09729,
    d: 5, s: '10:00', e: '14:00', xp: 120, gold: 55, going: 7, by: 6, zone: 300,
    desc: 'Lead families along the bog trails, point out wildlife and share facts about this rare raised peat bog. Training provided on your first shift.' },
  { id: 'harvest', cat: 'volunteer', icon: 'garden', title: 'Community Garden Harvest Helpers', place: 'Terra Nova Rural Park', lat: 49.17287, lng: -123.19615,
    d: 4, s: '09:00', e: '11:30', xp: 90, gold: 45, going: 15, by: 12, zone: 260,
    desc: 'Harvest, wash and pack produce at the Terra Nova community gardens — fresh food goes to local meal programs.' },
  { id: 'hampers', cat: 'volunteer', icon: 'volunteer', title: 'Holiday Hamper Packing', place: 'Lansdowne Centre', lat: 49.17555, lng: -123.13248,
    d: 2, s: '17:00', e: '20:00', xp: 110, gold: 60, going: 33, by: 0,
    desc: 'Pack hampers of food and gifts for Richmond families in need. A fun, fast-paced evening shift — bring a friend or your whole team.' },
  { id: 'tutor', cat: 'volunteer', icon: 'learn', title: 'Homework Club Tutor', place: 'Cambie Library', lat: 49.1836, lng: -123.0946,
    d: 1, s: '15:30', e: '17:30', xp: 100, gold: 45, going: 6, by: 11,
    desc: 'Help elementary students with reading and math after school. Volunteers must be 16+ and commit to one afternoon a week.' },
  { id: 'shoreline', cat: 'volunteer', icon: 'water', title: 'Iona Beach Shoreline Cleanup', place: 'Iona Beach Regional Park', lat: 49.21416, lng: -123.18733,
    d: 9, s: '10:00', e: '13:00', xp: 130, gold: 65, going: 22, by: 4,
    desc: 'Clear plastic and debris from the shoreline and log what you find for the national cleanup database. Buses not available — carpools organised in the group chat.' },

  // ---------- Jobs ----------
  { id: 'lifeguard', cat: 'jobs', icon: 'job', title: 'Lifeguard / Swim Instructor', place: 'Watermania', lat: 49.13595, lng: -123.06318, pay: '$24.10/hr',
    d: 12, s: '09:00', e: '17:00', xp: 60, gold: 120, going: 11, by: 3, dateLabel: 'Apply by',
    desc: 'Part-time and casual shifts teaching swim lessons and guarding public swims. NLS and WSI certification required (or in progress). Flexible hours that work around school.' },
  { id: 'camp', cat: 'jobs', icon: 'job', title: 'Day Camp Leader', place: 'City Centre Community Centre', lat: 49.17137, lng: -123.13986, pay: '$19.80/hr',
    d: 14, s: '09:00', e: '17:00', xp: 60, gold: 100, going: 24, by: 5, dateLabel: 'Apply by',
    desc: 'Lead games, crafts and field trips for kids aged 6–12 during school breaks. First Aid an asset. Great first job for students 16+.' },
  { id: 'parkscrew', cat: 'jobs', icon: 'job', title: 'Youth Parks Crew (Seasonal)', place: 'Garden City Community Park', lat: 49.1636, lng: -123.1220, pay: '$21.00/hr',
    d: 20, s: '09:00', e: '17:00', xp: 60, gold: 110, going: 17, by: 9, dateLabel: 'Apply by',
    desc: 'Outdoor work maintaining parks, trails and playgrounds. Ages 16–24. Training and safety gear provided.' },
  { id: 'barista', cat: 'jobs', icon: 'coffee', title: 'Barista — Part Time', place: 'Steveston Village café', lat: 49.1262, lng: -123.1826, pay: '$18.25/hr + tips',
    d: 7, s: '07:00', e: '15:00', xp: 50, gold: 90, going: 8, by: 13, dateLabel: 'Apply by',
    desc: 'Friendly local café looking for a weekend barista. Experience is a plus but we will train the right person.' },
  { id: 'aberdeen', zh: true, cat: 'jobs', icon: 'job', title: 'Customer Service Associate', place: 'Aberdeen Centre', lat: 49.18382, lng: -123.13378, pay: '$19.50/hr',
    d: 10, s: '10:00', e: '19:00', xp: 50, gold: 90, going: 13, by: 1, dateLabel: 'Apply by',
    desc: 'Guest services role at the information desk. English plus Cantonese or Mandarin is an asset.' },
  { id: 'page', cat: 'jobs', icon: 'library', title: 'Library Page (Part Time)', place: 'Brighouse Library', lat: 49.1643, lng: -123.141, pay: '$18.40/hr',
    d: 9, s: '16:00', e: '20:00', xp: 50, gold: 80, going: 5, by: 12, dateLabel: 'Apply by',
    desc: 'Shelve books, tidy collections and help patrons find items. Evenings and weekends; ideal for high school students.' },
  { id: 'rink', cat: 'jobs', icon: 'hockey', title: 'Ice Rink Attendant', place: 'Richmond Ice Centre', lat: 49.13639, lng: -123.06669, pay: '$20.15/hr',
    d: 11, s: '06:00', e: '22:00', xp: 50, gold: 95, going: 4, by: 3, dateLabel: 'Apply by',
    desc: 'Help run public skates, assist with skate rentals and keep the arena safe and welcoming.' },
  { id: 'retail', cat: 'jobs', icon: 'cart', title: 'Retail Sales Associate', place: 'CF Richmond Centre', lat: 49.16723, lng: -123.13847, pay: '$18.50/hr',
    d: 6, s: '10:00', e: '21:00', xp: 50, gold: 85, going: 20, by: 7, dateLabel: 'Apply by',
    desc: 'Several stores hiring for the busy season. Bring your resume to the guest services kiosk — on-the-spot interviews this week.' },
  { id: 'warehouse', cat: 'jobs', icon: 'job', title: 'Warehouse Associate', place: 'Sea Island / YVR area', lat: 49.1930, lng: -123.1720, pay: '$22.00/hr',
    d: 15, s: '06:00', e: '14:30', xp: 50, gold: 110, going: 9, by: 15, dateLabel: 'Apply by',
    desc: 'Full-time day shift handling air cargo. Forklift certification an asset; training available.' },
  { id: 'coop', cat: 'jobs', icon: 'learn', title: 'Junior Web Developer Co-op', place: 'Kwantlen Polytechnic — Richmond', lat: 49.17517, lng: -123.12742, pay: '$23.00/hr',
    d: 18, s: '09:00', e: '17:00', xp: 70, gold: 120, going: 12, by: 6, dateLabel: 'Apply by',
    desc: '4-month co-op building websites for local non-profits. HTML, CSS and JavaScript basics required.' },

  // ---------- Events ----------
  { id: 'riverrock', cat: 'events', icon: 'mic', title: 'Live at River Rock: Indie Night', short: 'Live at River Rock - Indie Night 20th Anniversar...',
    place: 'River Rock Show Theatre', lat: 49.19631, lng: -123.1278, d: 0, s: '19:30', e: '23:00', xp: 70, gold: 35, going: 5, by: 3, featured: true, venue: true,
    desc: 'An evening of local indie bands celebrating 20 years of live music in Richmond. All ages show until 9 PM, 19+ after. Doors at 7 PM.' },
  { id: 'nightmarket', zh: true, cat: 'events', icon: 'ferris', title: 'Night Market: Food & Lights', place: 'Richmond Night Market, River Rd', lat: 49.19378, lng: -123.13358,
    d: 0, s: '17:00', e: '23:59', xp: 80, gold: 40, going: 98, by: 1,
    desc: 'Hundreds of food stalls, games and light installations. Check in at 3 food stalls to complete the mini-quest and earn bonus Gold.' },
  { id: 'farmers', cat: 'events', icon: 'garden', title: 'Steveston Farmers & Artisans Market', place: 'Steveston Community Centre', lat: 49.12502, lng: -123.17843,
    d: 2, s: '10:00', e: '15:00', xp: 50, gold: 25, going: 37, by: 14,
    desc: 'Local farmers, bakers and makers in the heart of Steveston. Bring a reusable bag!' },
  { id: 'movie', cat: 'events', icon: 'sparkles', title: 'Family Movie Night', place: 'Thompson Community Park', lat: 49.16461, lng: -123.16888,
    d: 3, s: '18:30', e: '21:00', xp: 40, gold: 20, going: 44, by: 4,
    desc: 'Free family movie on the big screen. Bring blankets and lawn chairs — popcorn by donation to the youth council.' },
  { id: 'concert', cat: 'events', icon: 'music', title: 'Plaza Concert Series', place: 'Richmond Cultural Centre Plaza', lat: 49.16395, lng: -123.1415,
    d: 1, s: '12:00', e: '13:30', xp: 40, gold: 20, going: 29, by: 8,
    desc: 'Lunchtime live music outside the Cultural Centre featuring local musicians. Free.' },
  { id: 'lantern', zh: true, cat: 'events', icon: 'sparkles', title: 'Lantern Walk at Minoru Lakes', place: 'Minoru Lakes', lat: 49.1685, lng: -123.14423,
    d: 5, s: '18:00', e: '20:30', xp: 60, gold: 30, going: 64, by: 1,
    desc: 'Make a lantern at the craft tent, then join a glowing evening walk around Minoru Lakes. Lanterns are free while supplies last.' },
  { id: 'blockparty', cat: 'events', icon: 'event', title: 'South Arm Block Party', place: 'South Arm Park', lat: 49.1387, lng: -123.12489,
    d: 8, s: '12:00', e: '16:00', xp: 50, gold: 25, going: 51, by: 10,
    desc: 'Meet your neighbours! Bouncy castle, food trucks, local performers and info booths from community groups.' },
  { id: 'maritime', cat: 'events', icon: 'boat', title: 'Shipyards Maritime Day', place: 'Britannia Shipyards', lat: 49.121, lng: -123.1703,
    d: 13, s: '11:00', e: '17:00', xp: 60, gold: 30, going: 27, by: 8,
    desc: 'Wooden boats, rope-making demos, live music and heritage tours at the historic shipyards.' },

  // ---------- Youth ----------
  { id: 'leadership', cat: 'youth', icon: 'learn', title: 'Youth Leadership Program', place: 'Cambie Community Centre', lat: 49.18387, lng: -123.08202,
    d: 4, s: '18:00', e: '20:00', xp: 120, gold: 50, going: 16, by: 5,
    desc: 'Ages 13–18. Plan real community events, build your resume and earn volunteer hours. Free to join.' },
  { id: 'teennight', cat: 'youth', icon: 'sports', title: 'Teen Night: Games & Pizza', place: 'Thompson Community Centre', lat: 49.1626, lng: -123.1645,
    d: 0, s: '18:00', e: '21:00', xp: 50, gold: 25, going: 21, by: 13,
    desc: 'Video games, board games, ping pong and free pizza. Drop in — ages 12–18.' },
  { id: 'coding', cat: 'youth', icon: 'learn', title: 'Youth Coding Club', place: 'Hamilton Community Centre', lat: 49.17645, lng: -122.96517,
    d: 2, s: '16:00', e: '17:30', xp: 80, gold: 35, going: 10, by: 6,
    desc: 'Build games and websites with friends. Laptops provided. No experience needed, ages 10–16.' },
  { id: 'skate', cat: 'youth', icon: 'sports', title: 'Skateboard Clinic', place: 'West Richmond Community Centre', lat: 49.146, lng: -123.17783,
    d: 6, s: '14:00', e: '16:00', xp: 60, gold: 25, going: 14, by: 7,
    desc: 'Learn the basics or level up your tricks with local coaches. Helmets required — loaners available.' },

  // ---------- Sports ----------
  { id: 'hoops', cat: 'sports', icon: 'sports', title: 'Drop-in Basketball', place: 'Richmond Olympic Oval', lat: 49.17469, lng: -123.15168,
    anytime: true, xp: 40, gold: 20, going: 18, by: 9,
    desc: 'Courts open for drop-in play all day. Pick-up games run every hour — just show up.' },
  { id: 'skating', cat: 'sports', icon: 'hockey', title: 'Public Skate', place: 'Richmond Olympic Oval', lat: 49.1744, lng: -123.1512,
    d: 0, s: '12:00', e: '20:00', xp: 40, gold: 20, going: 35, by: 3,
    desc: 'Skate on the Olympic-sized ice. Skate rentals available. Family-friendly music sessions on weekends.' },
  { id: 'pickleball', cat: 'sports', icon: 'sports', title: 'Pickleball Drop-In', place: 'Minoru Centre for Active Living', lat: 49.1635, lng: -123.1453,
    d: 1, s: '09:00', e: '11:00', xp: 40, gold: 20, going: 22, by: 14,
    desc: 'All skill levels. Paddles and balls available to borrow. Courts rotate every 15 minutes.' },
  { id: 'soccer', cat: 'sports', icon: 'soccer', title: 'Community Soccer League', place: 'King George Park', lat: 49.18292, lng: -123.08683,
    d: 3, s: '18:00', e: '20:00', xp: 60, gold: 25, going: 40, by: 5,
    desc: 'Co-ed recreational league looking for players. Teams formed on the night — all abilities welcome.' },
  { id: 'bikeride', cat: 'sports', icon: 'bike', title: 'Group Ride: Railway Greenway', place: 'Railway Greenway', lat: 49.14788, lng: -123.17015,
    d: 2, s: '09:30', e: '11:30', xp: 70, gold: 30, going: 15, by: 11,
    desc: 'A relaxed 15 km social ride along the Railway Greenway to Steveston and back. Helmets required.' },

  // ---------- Arts ----------
  { id: 'pottery', cat: 'arts', icon: 'arts', title: 'Pottery Studio Open House', place: 'Richmond Arts Centre', lat: 49.1642, lng: -123.1409,
    d: 4, s: '13:00', e: '16:00', xp: 50, gold: 25, going: 19, by: 2,
    desc: 'Try the wheel for free, meet instructors and register for winter classes.' },
  { id: 'gallery', cat: 'arts', icon: 'arts', title: 'Art Gallery Family Sunday', place: 'Richmond Art Gallery', lat: 49.16415, lng: -123.14071,
    d: 1, s: '13:00', e: '16:00', xp: 50, gold: 25, going: 28, by: 12,
    desc: 'Free hands-on art activities for families inspired by the current exhibition.' },
  { id: 'publicart', cat: 'arts', icon: 'arts', title: 'Public Art Walking Tour', place: 'No. 3 Road Art Columns', lat: 49.1705, lng: -123.1366,
    anytime: true, xp: 70, gold: 35, going: 16, by: 8,
    desc: 'Self-guided tour of the public artworks along No. 3 Road and the Canada Line. Scan each piece to unlock its story.' },
  { id: 'openmic', cat: 'arts', icon: 'mic', title: 'Open Mic Night', place: 'Steveston Village', lat: 49.1260, lng: -123.1850,
    d: 0, s: '19:00', e: '22:00', xp: 50, gold: 25, going: 12, by: 13,
    desc: 'Music, poetry and comedy. Sign-up sheet opens at 6:30 PM. All ages until 9 PM.' },

  // ---------- Outdoors ----------
  { id: 'birding', cat: 'outdoors', icon: 'eyes', title: 'Birdwatching at Iona', place: 'Iona Beach Regional Park', lat: 49.216, lng: -123.202,
    d: 3, s: '08:00', e: '10:30', xp: 60, gold: 30, going: 11, by: 15,
    desc: 'Guided walk to spot shorebirds and raptors. Binoculars available to borrow.' },
  { id: 'fishing', cat: 'outdoors', icon: 'fishing', title: 'Learn to Fish Clinic', place: 'Steveston Fisherman\'s Wharf', lat: 49.12311, lng: -123.18404,
    d: 7, s: '10:00', e: '12:00', xp: 70, gold: 30, going: 9, by: 9,
    desc: 'Free beginner clinic covering gear, knots and safety. Rods provided. Ages 8+.' },
  { id: 'treeplant', cat: 'outdoors', icon: 'garden', title: 'Tree Planting Day', place: 'McDonald Beach Park', lat: 49.21261, lng: -123.1682,
    d: 10, s: '10:00', e: '13:00', xp: 120, gold: 55, going: 30, by: 6,
    desc: 'Help plant 300 native trees and shrubs along the river. Tools, gloves and snacks provided.' },
  { id: 'blossom', cat: 'outdoors', icon: 'blossom', title: 'Japanese Garden Stroll', place: 'Garry Point — Kuno Garden', lat: 49.12511, lng: -123.19385,
    anytime: true, xp: 40, gold: 20, going: 8, by: 15,
    desc: 'A peaceful self-guided stroll through the Kuno Garden honouring Steveston\'s Japanese-Canadian history.' },

  // ---------- Seniors ----------
  { id: 'taichi', zh: true, cat: 'seniors', icon: 'lotus', title: 'Tai Chi in the Park', place: 'Minoru Park', lat: 49.1662, lng: -123.1447,
    d: 1, s: '08:30', e: '09:30', xp: 40, gold: 20, going: 25, by: 1,
    desc: 'Gentle morning tai chi led by a certified instructor. All levels welcome, free.' },
  { id: 'coffeechat', cat: 'seniors', icon: 'coffee', title: 'Coffee & Conversation', place: 'Steveston Community Centre', lat: 49.1252, lng: -123.1782,
    d: 2, s: '10:00', e: '11:30', xp: 30, gold: 15, going: 18, by: 14,
    desc: 'Drop in for coffee, cookies and good company. Volunteers on hand to share program info.' },
  { id: 'memory', cat: 'seniors', icon: 'heart', title: 'Memory Café', place: 'Minoru Centre for Active Living', lat: 49.1638, lng: -123.1459,
    d: 5, s: '14:00', e: '15:30', xp: 30, gold: 15, going: 12, by: 0,
    desc: 'A welcoming social space for people living with memory loss and their care partners.' },
  { id: 'chairyoga', cat: 'seniors', icon: 'lotus', title: 'Chair Yoga', place: 'South Arm Community Centre', lat: 49.14, lng: -123.12764,
    d: 3, s: '10:30', e: '11:30', xp: 30, gold: 15, going: 14, by: 6,
    desc: 'Improve flexibility and balance with seated yoga. Suitable for all mobility levels.' }
];

/* Friends shown on the map ("Elizabeth nearby") */
RX.FRIENDS = [
  { p: 0, lat: 49.1662, lng: -123.1318, note: 'is doing Coffee Explorer' },
  { p: 4, lat: 49.1268, lng: -123.1800, note: 'is on the Heritage Trail Hunt' },
  { p: 10, lat: 49.1826, lng: -123.1300, note: 'is on the Dumpling Trail' }
];

/* Report types. Each has required questions that must be answered before a report can be sent. */
RX.WHEN = ['Happening now', 'Within the last hour', 'Earlier today', 'Yesterday or earlier'];
RX.REPORT_TYPES = [
  { id: 'overdose', label: 'Overdose / Drug Use', icon: 'syringe', color: '#ef4444', questions: [
    { id: 'awake', q: 'Is the person awake and responding?', opts: ['Yes', 'No', 'Not sure', 'No one in distress'], required: true },
    { id: 'people', q: 'How many people are involved?', opts: ['1', '2', '3 or more'], required: true },
    { id: 'seen', q: 'What did you see?', opts: ['Public drug use', 'Drug dealing', 'Person in distress', 'Drug paraphernalia'], multi: true }
  ] },
  { id: 'needles', label: 'Needles / Drug Debris', icon: 'pill', color: '#f97316', questions: [
    { id: 'count', q: 'How many items?', opts: ['1–2', '3–10', 'More than 10'], required: true },
    { id: 'where', q: 'Where are they?', opts: ['Park / playground', 'Sidewalk / street', 'School area', 'Transit stop', 'Private property', 'Other'], required: true }
  ] },
  { id: 'suspicious', label: 'Suspicious Activity', icon: 'eyes', color: '#f59e0b', questions: [
    { id: 'now', q: 'Is it still happening?', opts: ['Yes, right now', 'No, it already happened'], required: true },
    { id: 'what', q: 'What best describes it?', opts: ['Break-in attempt', 'Possible theft', 'Someone loitering', 'Vehicle involved', 'Other'], multi: true, required: true }
  ] },
  { id: 'vandalism', label: 'Vandalism / Graffiti', icon: 'warning', color: '#eab308', questions: [
    { id: 'what', q: 'What was damaged?', opts: ['Graffiti', 'Bus shelter', 'Park equipment', 'Street sign', 'Building / wall', 'Vehicle', 'Other'], required: true },
    { id: 'hateful', q: 'Is it offensive or hateful?', opts: ['Yes', 'No'] }
  ] },
  { id: 'dumping', label: 'Illegal Dumping', icon: 'dumping', color: '#84cc16', questions: [
    { id: 'what', q: 'What was dumped?', opts: ['Furniture', 'Mattress', 'Garbage bags', 'Appliances', 'Construction waste', 'Hazardous items'], multi: true, required: true },
    { id: 'size', q: 'How much is there?', opts: ['Small (fits in a car)', 'Medium (pickup load)', 'Large (more than a truck)'], required: true }
  ] },
  { id: 'road', label: 'Road / Sidewalk Hazard', icon: 'construction', color: '#06b6d4', questions: [
    { id: 'issue', q: 'What is the problem?', opts: ['Pothole', 'Sidewalk damage', 'Debris on road', 'Flooding', 'Sign down', 'Traffic signal problem'], required: true },
    { id: 'blocking', q: 'Is it blocking traffic or a sidewalk?', opts: ['Yes', 'No'], required: true }
  ] },
  { id: 'light', label: 'Streetlight Out', icon: 'light', color: '#3b82f6', questions: [
    { id: 'problem', q: 'What is wrong?', opts: ['Completely out', 'Flickering', 'Damaged pole', 'On during the day'], required: true },
    { id: 'howmany', q: 'How many lights?', opts: ['One light', 'Several in a row'] }
  ] },
  { id: 'noise', label: 'Noise', icon: 'noise', color: '#8b5cf6', questions: [
    { id: 'source', q: 'Where is the noise from?', opts: ['Construction', 'Music / party', 'Vehicle', 'Industrial', 'Animal', 'Other'], required: true },
    { id: 'ongoing', q: 'Is it still going on?', opts: ['Yes, still happening', 'No, it stopped'], required: true }
  ] },
  { id: 'animal', label: 'Animal Issue', icon: 'dog', color: '#a16207', questions: [
    { id: 'issue', q: 'What is the issue?', opts: ['Injured animal', 'Dead animal', 'Off-leash / aggressive dog', 'Wildlife', 'Lost pet'], required: true },
    { id: 'danger', q: 'Is anyone in danger?', opts: ['Yes', 'No', 'Not sure'], required: true }
  ] },
  { id: 'other', label: 'Something Else', icon: 'megaphone', color: '#64748b', questions: [] }
];

/* Categories people can pick when submitting an event for City review */
RX.EVENT_CATS = ['events', 'study', 'volunteer', 'youth', 'sports', 'arts', 'outdoors', 'seniors'];
RX.EVENT_SIZES = ['Under 25', '25–100', '100–500', '500+'];

RX.CONTACTS = [
  { label: 'Emergency — Police, Fire, Ambulance', num: '911', icon: 'sos', urgent: true },
  { label: 'Richmond RCMP non-emergency', num: '604-278-1212', icon: 'police' },
  { label: 'City of Richmond (City Hall)', num: '604-276-4000', icon: 'city' },
  { label: 'HealthLink BC — nurse & substance use info', num: '811', icon: 'heart' }
];
