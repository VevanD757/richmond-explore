#!/usr/bin/env python3
"""Generate js/places-data.js: sample events placed at real Richmond, BC locations.

Input:  data/osm-places.json (snapshot of named places from OpenStreetMap via Nominatim,
        © OpenStreetMap contributors, ODbL).
Output: js/places-data.js (appends to RX.OPPS).

Events, organizers and attendance are sample data; the places and coordinates are real.
Weekly events use `wd` (0=Sun..6=Sat) so the app always shows the next upcoming date.
Run:  python3 tools/build_places.py
"""
import json, random, re, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
rnd = random.Random(604)  # Richmond area code, for a stable output
B = dict(s=49.08, n=49.24, w=-123.26, e=-122.94)
NPEOPLE = 16

raw = json.load(open(os.path.join(ROOT, 'data', 'osm-places.json')))

def ok(p):
    a = p['addr']
    return p['name'] and a.get('city') == 'Richmond' and B['s'] < p['lat'] < B['n'] and B['w'] < p['lng'] < B['e']

def street(p):
    a = p['addr']
    road = a.get('road', '')
    road = re.sub(r'^Number (\d) Road', r'No. \1 Rd', road)
    road = road.replace(' Road', ' Rd').replace(' Street', ' St').replace(' Avenue', ' Ave').replace(' Highway', ' Hwy').replace(' Boulevard', ' Blvd').replace(' Way', ' Way')
    return (a.get('house_number', '') + ' ' + road).strip() if road else ''

def hood(p):
    a = p['addr']
    return a.get('neighbourhood') or a.get('quarter') or a.get('suburb') or ''

places = [p for p in raw.values() if ok(p)]
# de-duplicate same name within ~40 m
seen, uniq = [], []
for p in sorted(places, key=lambda p: p['name']):
    if any(q['name'] == p['name'] and abs(q['lat'] - p['lat']) < 0.0004 and abs(q['lng'] - p['lng']) < 0.0006 for q in seen):
        continue
    seen.append(p); uniq.append(p)
places = uniq

def kind(p):
    t, n = p['type'], p['name'].lower()
    if t in ('cafe',) or p['term'] in ('cafe', 'tea', 'bubble tea', 'bakery') and t in ('cafe', 'bakery', 'fast_food', 'ice_cream', 'confectionery', 'tea', 'coffee'):
        return 'cafe'
    if t == 'library': return 'library'
    if t == 'community_centre' or 'community centre' in n: return 'cc'
    if t in ('park', 'nature_reserve', 'garden', 'recreation_ground', 'playground') and 'park' in n or t == 'nature_reserve': return 'park'
    if t in ('school', 'college', 'university') and ('secondary' in n or 'college' in n or 'university' in n or 'polytechnic' in n): return 'school'
    if t in ('sports_centre', 'ice_rink', 'stadium', 'swimming_pool') or 'arena' in n or 'oval' in n: return 'sport'
    if t in ('arts_centre', 'museum', 'gallery', 'theatre', 'attraction'): return 'arts'
    return None

bykind = {}
SKIP = re.compile(r'masonic|ukrainian|community centre park|industrial|laser|gun club|karts|billiards|snooker|indoor golf|equestrian|outdoor pool|kidooland|cre.arts|lipont|adventure|air park|archery', re.I)
for p in places:
    k = kind(p)
    if k and not SKIP.search(p['name']): bykind.setdefault(k, []).append(p)
# one entry per historic site
_seen = set(); bykind['arts'] = [p for p in bykind.get('arts', []) if not (p['name'] in _seen or _seen.add(p['name']))]

# keep cafés that make sense for sitting down (skip bubble-tea counters for study groups if possible)
STUDY_OK = [p for p in bykind.get('cafe', []) if p['type'] == 'cafe' and not re.search(r'tim hortons|bubble|waffle|tea & juice|dollarboba|chatime|presotea|polar bear', p['name'], re.I)]
CAFES = [p for p in bykind.get('cafe', []) if p['type'] == 'cafe']
WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

out, used = [], {}
def pick(lst, maxuse=2):
    lst = [p for p in lst if used.get(id(p), 0) < maxuse] or lst
    p = rnd.choice(lst); used[id(p)] = used.get(id(p), 0) + 1; return p

def pname(p):
    n = p['name']
    m = re.match(r'RPL: (.+?)(?: \(Main\))? Branch', n)
    return f'Richmond Public Library – {m.group(1)}' if m else n

def where(p):
    s = street(p)
    return pname(p) + (f', {s}' if s else '')

def add(cat, icon, title, p, desc, *, wd=None, d=None, s='18:00', e='20:00', xp=None, gold=None, going=None, by=None, pay=None, dateLabel=None, byName=None):
    o = dict(id=f'p{len(out) + 1}', cat=cat, icon=icon, title=title, place=where(p), hood=hood(p),
             lat=round(p['lat'], 5), lng=round(p['lng'], 5), s=s, e=e,
             xp=xp or rnd.choice([40, 50, 60, 70, 80]), gold=gold or rnd.choice([20, 25, 30, 35, 40]),
             going=going if going is not None else rnd.randint(4, 38), desc=desc, gen=True)
    if wd is not None: o['wd'] = wd
    else: o['d'] = d if d is not None else rnd.randint(0, 20)
    if byName: o['byName'] = byName
    else: o['by'] = by if by is not None else rnd.randrange(NPEOPLE)
    if pay: o['pay'] = pay
    if dateLabel: o['dateLabel'] = dateLabel
    out.append(o)

# ---------------- study groups (cafés + libraries) ----------------
STUDY = [
    ('Calculus 12 Study Group', 'Work through derivatives, limits and past provincial-style questions together. Bring your textbook or worksheets — we split into small tables by unit.'),
    ('UBC MATH 100 / 101 Study Session', 'Weekly problem-set session for first-year UBC calculus. We go through the hardest WeBWorK questions first, then review for the next midterm.'),
    ('SFU MATH 151 Exam Prep', 'Group review for SFU Calculus I. Bring the questions you’re stuck on — whoever has solved it explains it on the whiteboard sheet.'),
    ('KPU Nursing Study Circle', 'Kwantlen nursing students reviewing pharmacology, patho and NCLEX-style questions. Flashcards provided; quiet but friendly.'),
    ('Chemistry 11 Homework Help', 'Stoichiometry, moles and lab reports. Senior students and a retired teacher volunteer to help — no question is too basic.'),
    ('Physics 12 Problem Night', 'Kinematics, forces, circuits and momentum. We do one past exam per session and compare solutions.'),
    ('Biology 12 Flashcard Night', 'Anatomy, DNA and cell processes. We quiz each other with flashcards and make shared study sheets.'),
    ('English 12 Essay Workshop', 'Peer feedback on essays and the Grade 12 literacy assessment. Bring a draft — we pair up and swap edits.'),
    ('IELTS Speaking Practice', 'Practise Part 1, 2 and 3 speaking questions with timed partners. Great if you’re preparing for study or immigration.'),
    ('Canadian Citizenship Test Study Group', 'Study “Discover Canada” together — history, government, rights and responsibilities. We finish with a practice quiz.'),
    ('Coding Interview Prep (LeetCode)', 'Solve two LeetCode problems as a group, then walk through the best solutions. Python, Java or C++ all welcome.'),
    ('Python & Data Science Study Circle', 'Learning pandas, plotting and basic machine learning together. Laptops recommended — we follow a free online course chapter by chapter.'),
    ('CPA / Accounting Study Group', 'CPA PEP candidates working through case questions and technical review. Quiet, focused, and very caffeinated.'),
    ('MCAT Prep Group', 'Content review rotates between bio/biochem, chem/phys and CARS passages. Timed practice sets every second week.'),
    ('LSAT Logic Games Group', 'Logical reasoning and analytical reasoning drills with timed sections and explanation round-tables.'),
    ('BC Driver’s Knowledge Test Study', 'Getting your L? Practise road signs and rules with the free ICBC practice tests. Quick, social and useful.'),
    ('AP Chemistry Review', 'Equilibrium, kinetics and thermodynamics — free-response practice for students writing the AP exam.'),
    ('Grade 9–10 Math Homework Hangout', 'Drop-in homework help for younger students. High school volunteers help with algebra and geometry.'),
    ('Silent Study & Pomodoro Session', 'No tutoring, just accountability. 25 minutes focused work, 5 minutes break, repeat. Phones face down!'),
    ('French 11 Conversation Practice', 'Speak only French for an hour — games, prompts and oral exam practice for French 11 and 12.'),
    ('SAT Math Study Group', 'Digital SAT math practice: algebra, data analysis and advanced math. We review one practice module per week.'),
    ('Computer Science 11 Help Session', 'Java and Python basics, loops, arrays and projects. Bring your laptop and the assignment you’re stuck on.'),
    ('Economics 101 Study Group', 'Supply and demand, elasticity and market structures for first-year econ students at UBC, SFU, KPU and Langara.'),
    ('Mandarin HSK Study Group', 'Preparing for HSK 3–4: vocabulary drills, listening practice and character writing together.'),
]
study_pool = STUDY_OK + bykind.get('library', []) * 3
for i, (t, blurb) in enumerate(STUDY):
    for rep in range(2 if i < 10 else 1):
        p = pick(study_pool, 2)
        lib = kind(p) == 'library'
        wd = rnd.choice([1, 2, 3, 4, 6, 0])
        s, e = (rnd.choice(['13:00', '14:00']), rnd.choice(['16:00', '17:00'])) if wd in (0, 6) else (rnd.choice(['18:00', '18:30', '19:00']), rnd.choice(['20:30', '21:00']))
        spot = 'the study tables on the main floor' if lib else 'the big table at the back'
        add('study', rnd.choice(['library', 'pencil', 'memo', 'laptop']) if not t.startswith('Coding') and not t.startswith('Python') else 'laptop', t, p,
            f'{blurb} We meet at {pname(p)} — look for the group at {spot}. Free to join' + ('.' if lib else ' — please grab a drink to support the café.'),
            wd=wd, s=s, e=e, xp=rnd.choice([60, 70, 80, 90]), gold=rnd.choice([25, 30, 35]))

# ---------------- café socials ----------------
CAFE_SOCIAL = [
    ('events', 'speech', 'Mandarin–English Language Exchange', '30 minutes in English, 30 minutes in Mandarin. Beginners and native speakers both welcome — we mix tables every round.'),
    ('events', 'speech', 'Cantonese–English Conversation Café', 'Practise everyday Cantonese and English in a relaxed setting. Topic cards provided for each table.'),
    ('events', 'speech', 'Punjabi–English Language Exchange', 'Swap languages over chai and coffee. Great for newcomers and anyone learning Punjabi.'),
    ('events', 'speech', 'Tagalog & English Coffee Chat', 'Friendly conversation practice in Tagalog and English — all levels.'),
    ('events', 'speech', 'Korean–English Language Meetup', 'Pair up with a partner for 20-minute rounds in Korean and English. K-drama talk encouraged.'),
    ('events', 'speech', 'Japanese Conversation Hour', 'Casual Japanese practice for learners from N5 to N2, with native speakers helping each table.'),
    ('events', 'dice', 'Board Game Night', 'We bring Catan, Codenames, Ticket to Ride and more. Drop in, grab a seat and we’ll teach you a game.'),
    ('events', 'chess', 'Richmond Chess Club Meetup', 'Casual and rated games, all levels. Boards and clocks provided — bring a friend.'),
    ('arts', 'memo', 'Café Book Club', 'This month’s pick is announced in the group chat. Read as much as you like and join the discussion.'),
    ('arts', 'yarn', 'Knit & Crochet Circle', 'Bring your project or learn the basics — spare needles and yarn available for beginners.'),
    ('arts', 'paintbrush', 'Urban Sketching Meetup', 'Sketch the street and the people around the café. Any medium; we share our pages at the end.'),
    ('arts', 'pencil', 'Writers’ Circle', 'Short prompts, quiet writing time and optional sharing. Fiction, poetry and journaling all welcome.'),
    ('events', 'laptop', 'Remote Workers Co-working Morning', 'Work from a café with other remote workers and freelancers. Quick intros, then heads-down focus time.'),
    ('events', 'coffee', 'New to Richmond? Coffee Meetup', 'Just moved here? Meet other newcomers, get local tips and make friends. Settlement workers drop by with info.'),
    ('events', 'coffee', 'Parents’ Coffee Morning', 'Bring the little ones — a chance for parents and caregivers to connect. Stroller-friendly.'),
    ('events', 'laptop', 'Founders & Builders Coffee', 'Startup founders, students and makers sharing what they’re building. Five-minute demos welcome.'),
    ('arts', 'photo', 'Photography Walk (meet at café)', 'Meet for coffee, then a one-hour photo walk around the neighbourhood. Phones and cameras both fine.'),
    ('seniors', 'tea', 'Seniors’ Tea & Chat', 'Relaxed afternoon conversation over tea. Volunteers help with phone and computer questions too.'),
    ('events', 'puzzle', 'Trivia & Puzzle Night', 'Teams of up to five. Three rounds of general knowledge, Richmond history and picture puzzles.'),
    ('youth', 'bubbletea', 'Teen Bubble Tea Social', 'Ages 13–18: meet other students, play games and plan volunteer projects. Hosted by youth leaders.'),
]
for cat, icon, t, blurb in CAFE_SOCIAL:
    p = pick(CAFES, 1)
    wd = rnd.choice([0, 2, 3, 4, 5, 6])
    s, e = (('10:00', '11:30') if 'Morning' in t else ('14:00', '16:00') if cat == 'seniors' else (rnd.choice(['18:30', '19:00']), rnd.choice(['20:30', '21:00'])))
    add(cat, icon, t, p, f'{blurb} Meeting at {pname(p)}.', wd=wd, s=s, e=e)

# ---------------- libraries ----------------
LIB = [
    ('youth', 'teddy', 'Family Storytime', 'Songs, rhymes and picture books for ages 0–5 with a caregiver.', 1, '10:30', '11:15'),
    ('youth', 'memo', 'Teen Book Club', 'Ages 13–18. Snacks, debates and a new read every month.', 3, '16:00', '17:00'),
    ('jobs', 'memo', 'Resume & Job Search Clinic', 'One-on-one help polishing your resume and cover letter with a career advisor.', 2, '14:00', '16:00'),
    ('events', 'speech', 'English Conversation Circle', 'Practise English in small groups with trained volunteers. All levels welcome.', 4, '18:00', '19:30'),
    ('youth', 'robot', 'Coding for Kids', 'Ages 8–12 learn to code games with Scratch. Laptops provided.', 6, '13:00', '14:30'),
    ('arts', 'puzzle', 'Intro to 3D Printing', 'Design a keychain and watch it print in the Launchpad maker space.', 5, '15:00', '16:30'),
    ('seniors', 'laptop', 'Digital Skills for Seniors', 'Email, video calls, online banking safety and smartphone basics.', 2, '10:30', '12:00'),
    ('events', 'globe', 'Citizenship Test Prep Workshop', 'Learn what’s on the test and practise with sample questions.', 6, '11:00', '12:30'),
    ('events', 'chess', 'Library Chess Club', 'Casual games and lessons for all ages. Sets provided.', 5, '17:00', '19:00'),
    ('arts', 'memo', 'Author Talk & Signing', 'A local author reads from their new book, followed by Q&A.', None, '19:00', '20:30'),
]
for cat, icon, t, blurb, wd, s, e in LIB:
    for p in rnd.sample(bykind.get('library', []), min(2, len(bykind.get('library', [])))):
        if cat == 'jobs':
            add('jobs', icon, t, p, blurb + f' Free at {pname(p)}. Drop in, no registration needed.', wd=wd, s=s, e=e, pay='Free career support', dateLabel='Next session')
        else:
            add(cat, icon, t, p, blurb + f' Free at {pname(p)}.', wd=wd, d=None if wd is not None else rnd.randint(2, 18), s=s, e=e)

# ---------------- community centres ----------------
CC = [
    ('sports', 'badminton', 'Badminton Drop-in', 'Courts and shuttles provided; bring your racquet or borrow one. All levels.', '19:00', '21:30'),
    ('sports', 'pingpong', 'Table Tennis Drop-in', 'Four tables, round-robin play. Paddles available.', '13:00', '15:00'),
    ('sports', 'volleyball', 'Adult Volleyball Drop-in', 'Co-ed recreational volleyball. Teams formed on the night.', '19:30', '21:30'),
    ('sports', 'lotus', 'Gentle Yoga', 'A slow-flow class for all levels. Bring a mat if you have one.', '09:30', '10:30'),
    ('sports', 'music', 'Zumba Fitness', 'High-energy dance workout — no experience needed.', '18:00', '19:00'),
    ('seniors', 'music', 'Line Dancing for 55+', 'Learn new routines each week in a friendly group.', '10:00', '11:30'),
    ('youth', 'paintbrush', 'Kids Art Studio', 'Ages 6–10 explore painting, clay and collage.', '15:30', '17:00'),
    ('youth', 'sports', 'Youth Basketball Open Gym', 'Ages 12–18 drop-in basketball with youth workers on site.', '18:00', '20:00'),
    ('seniors', 'bowl', 'Community Lunch for Seniors', 'A hot, low-cost lunch and good company. Register at the front desk.', '12:00', '13:30'),
    ('seniors', 'dice', 'Mahjong Club', 'Friendly games for experienced players and beginners.', '13:00', '16:00'),
    ('events', 'cooking', 'Community Kitchen: Cook & Share', 'Cook a healthy meal together and take home leftovers.', '17:30', '19:30'),
    ('events', 'karaoke', 'Karaoke Night', 'Family-friendly karaoke with English, Cantonese, Mandarin and Punjabi songs.', '19:00', '21:00'),
    ('volunteer', 'volunteer', 'Volunteer Orientation', 'Find out how to volunteer at events, programs and the front desk. Earn hours for school.', '18:30', '19:30'),
    ('youth', 'robot', 'Robotics Club', 'Build and program LEGO robots for the regional challenge. Ages 9–14.', '16:00', '17:30'),
]
ccs = bykind.get('cc', [])
for cat, icon, t, blurb, s, e in CC:
    for p in rnd.sample(ccs, min(2, len(ccs))):
        add(cat, icon, t, p, f'{blurb} At {pname(p)}.', wd=rnd.randint(0, 6), s=s, e=e)

# ---------------- parks ----------------
PARK = [
    ('sports', 'running', 'Saturday 5K Run Club', 'Social 5K for all paces with a coffee stop after. Walkers welcome.', 6, '08:30', '09:30'),
    ('outdoors', 'running', 'Morning Walking Group', 'An easy-paced one-hour walk — great for meeting neighbours.', 2, '09:00', '10:00'),
    ('sports', 'sports', 'Outdoor Bootcamp', 'Bodyweight circuits for all levels. Bring water and a mat.', 4, '18:00', '19:00'),
    ('seniors', 'lotus', 'Tai Chi by the Trees', 'Gentle morning tai chi led by experienced volunteers.', 3, '08:00', '09:00'),
    ('outdoors', 'dog', 'Dog Owners’ Meetup', 'Off-leash-friendly social for dogs and their humans. Please follow park rules.', 0, '10:00', '11:00'),
    ('sports', 'frisbee', 'Ultimate Frisbee Pick-up', 'Co-ed pick-up games; bring a light and a dark shirt.', 3, '18:30', '20:00'),
    ('sports', 'cricket', 'Cricket Pick-up Games', 'Tape-ball cricket on the open field. Bats and stumps provided.', 0, '14:00', '17:00'),
    ('sports', 'soccer', 'Pick-up Soccer', 'Casual 7-a-side games. All skill levels.', 5, '18:00', '20:00'),
    ('volunteer', 'dumping', 'Park Cleanup Crew', 'Help keep the park clean. Gloves, grabbers and bags provided.', None, '10:00', '12:00'),
    ('volunteer', 'herb', 'Invasive Plant Pull', 'Remove blackberry and ivy to help native plants recover. Wear long sleeves.', None, '09:30', '12:00'),
    ('outdoors', 'eyes', 'Bird & Nature Walk', 'Spot herons, eagles and songbirds with a local naturalist.', None, '08:00', '10:00'),
    ('outdoors', 'photo', 'Golden Hour Photo Walk', 'Learn composition and light while exploring the park at sunset.', None, '16:00', '17:30'),
    ('events', 'bento', 'Neighbourhood Potluck Picnic', 'Bring a dish to share and a blanket. Games for kids.', None, '12:00', '15:00'),
    ('outdoors', 'kite', 'Kite Flying Afternoon', 'Bring a kite or borrow one. Best on windy days!', None, '13:00', '15:00'),
    ('outdoors', 'memo', 'Nature Journaling', 'Sketch and write about what you notice. Supplies provided.', None, '10:00', '11:30'),
    ('volunteer', 'garden', 'Tree Planting Morning', 'Plant native trees and shrubs with the parks team. Tools provided.', None, '09:00', '12:00'),
]
parks = [p for p in bykind.get('park', []) if not re.search(r'playground|tot lot|highway', p['name'], re.I)]
for cat, icon, t, blurb, wd, s, e in PARK:
    for p in rnd.sample(parks, min(2, len(parks))):
        add(cat, icon, t, p, f'{blurb} Meet at {pname(p)}.', wd=wd, d=None if wd is not None else rnd.randint(1, 21), s=s, e=e)

# ---------------- schools ----------------
SCHOOL = [
    ('youth', 'robot', 'Robotics Team Showcase', 'Students demo their competition robots — families and future members welcome.'),
    ('arts', 'music', 'Winter Band Concert', 'Concert band, jazz band and choir performances. Admission by donation.'),
    ('arts', 'sparkles', 'Student Drama Production', 'The drama department’s season show. Tickets at the door.'),
    ('youth', 'sports', 'Senior Boys Basketball Home Game', 'Come cheer on the home team!'),
    ('youth', 'sports', 'Senior Girls Volleyball Tournament', 'A full day of high-school volleyball. Free entry.'),
    ('volunteer', 'volunteer', 'Peer Tutoring Volunteers Needed', 'Senior students tutoring younger students after school. Earn volunteer hours.'),
    ('youth', 'microscope', 'Science Fair Open House', 'See student projects in chemistry, biology, physics and engineering.'),
]
for cat, icon, t, blurb in SCHOOL:
    p = pick(bykind.get('school', []), 1)
    add(cat, icon, t, p, f'{blurb} At {pname(p)}.', d=rnd.randint(1, 20), s=rnd.choice(['15:30', '18:30', '19:00']), e=rnd.choice(['17:30', '21:00']))

# ---------------- jobs at public facilities ----------------
JOBS = [
    ('Recreation Leader (Part-time)', 'cc', '$22.40/hr', 'Lead after-school and weekend programs for children and youth. First Aid an asset.'),
    ('Front Desk Customer Service', 'cc', '$21.10/hr', 'Register participants, answer questions and handle bookings. Evenings and weekends.'),
    ('Library Assistant (Auxiliary)', 'library', '$24.30/hr', 'Help patrons, process materials and support programs. On-call shifts.'),
    ('Youth Program Assistant', 'cc', '$19.80/hr', 'Support youth workers at drop-in programs. Ages 16–24.'),
    ('Fitness Instructor (Casual)', 'cc', '$28.00/hr', 'Teach group fitness classes. Certification required.'),
    ('Summer Parks Maintenance', 'park', '$21.00/hr', 'Seasonal outdoor work keeping parks and trails in great shape.'),
]
for t, k, pay, blurb in JOBS:
    p = pick(bykind.get(k, []) or ccs, 1)
    add('jobs', 'job', t, p, f'{blurb} Based at {pname(p)}. Sample listing — check the City of Richmond careers page for current openings.', d=rnd.randint(6, 25), s='09:00', e='17:00', pay=pay, dateLabel='Apply by', xp=60, gold=rnd.choice([90, 100, 110]))

# ---------------- sports & arts venues (activity matched to the venue) ----------------
VENUE = [
    (r'watermania', 'sports', 'water', 'Aquafit & Family Swim', 'Aquafit in the lap pool, then family swim with toys and floats.', '18:00', '20:00'),
    (r'minoru centre', 'seniors', 'water', 'Aquafit for 55+', 'Low-impact water workout in the warm pool.', '10:00', '11:00'),
    (r'badminton', 'sports', 'badminton', 'Badminton Social Night', 'Doubles rotation for intermediate players. Court fees split by the group.', '19:00', '22:00'),
    (r'pickleball', 'sports', 'sports', 'Pickleball Social Doubles', 'Rotating doubles for beginners and intermediate players.', '18:30', '20:30'),
    (r'tennis', 'sports', 'sports', 'Tennis Doubles Meetup', 'Social doubles on the public courts. Bring a can of balls.', '18:00', '20:00'),
    (r'fields at richmond olympic oval', 'sports', 'soccer', 'Rec Soccer League Night', 'Co-ed recreational league. Free agents welcome.', '19:00', '21:00'),
    (r'oval riverside', 'events', 'sparkles', 'Riverside Plaza Market', 'Local makers, food trucks and live music on the river.', '11:00', '16:00'),
    (r'martial arts', 'youth', 'sports', 'Youth Self-Defence Workshop', 'Ages 12–17 learn confidence and basic self-defence.', '16:00', '17:30'),
]
for p in bykind.get('sport', []):
    for rx, cat, icon, t, blurb, st_, en in VENUE:
        if re.search(rx, p['name'], re.I):
            add(cat, icon, t, p, f'{blurb} At {pname(p)}.', wd=rnd.randint(0, 6), s=st_, e=en); break
ARTS = {
    'Britannia': ('boat', 'Heritage Boatworks Demo', 'Watch wooden boat restoration and hear stories of Richmond’s shipbuilding history.'),
    'Gulf of Georgia': ('fishing', 'Cannery Guided Tour', 'Tour the historic cannery and learn about Steveston’s salmon industry.'),
    'Japanese Fishermen': ('boat', 'Japanese-Canadian Heritage Talk', 'Stories of Steveston’s Japanese-Canadian fishing community.'),
    'London Farm': ('tea', 'Heritage Farm Afternoon Tea', 'Tea, scones and a tour of the 1880s farmhouse and gardens.'),
    'Richmond Museum': ('arts', 'Museum Family Day', 'Hands-on activities and a scavenger hunt through the galleries.'),
    'Olympic Experience': ('trophy', 'Olympic Experience Open House', 'Try the bobsleigh and ski-jump simulators.'),
    'Steveston Museum': ('memo', 'Steveston Village History Walk', 'A guided walk starting at the 1905 bank building.'),
    'Railway Museum': ('sparkles', 'Tram & Railway Story Time', 'Climb aboard the restored interurban tram and hear its story.'),
}
for p in bykind.get('arts', []):
    k = next((k for k in ARTS if k.lower() in p['name'].lower()), None)
    if k:
        icon, t, blurb = ARTS[k]
        add('arts', icon, t, p, f'{blurb} At {pname(p)}.', d=rnd.randint(1, 20), s=rnd.choice(['11:00', '13:00', '14:00']), e=rnd.choice(['15:00', '16:00']))

# nudge events that share a venue so their pins don't sit exactly on top of each other
import math
groups = {}
for o in out: groups.setdefault((o['lat'], o['lng']), []).append(o)
for (la, ln), g in groups.items():
    for i, o in enumerate(g[1:], 1):
        a = i * 2.4; r = 0.00012 * (1 + i // 6)
        o['lat'] = round(la + r * math.sin(a), 5); o['lng'] = round(ln + r * 1.5 * math.cos(a), 5)

js = '/* GENERATED by tools/build_places.py — sample events at real Richmond places.\n   Places and coordinates: © OpenStreetMap contributors (ODbL). */\nRX.OPPS.push(\n' + ',\n'.join('  ' + json.dumps(o, ensure_ascii=False) for o in out) + '\n);\n'
open(os.path.join(ROOT, 'js', 'places-data.js'), 'w').write(js)
from collections import Counter
print(len(out), 'events;', dict(Counter(o['cat'] for o in out)))
print({k: len(v) for k, v in bykind.items()})
