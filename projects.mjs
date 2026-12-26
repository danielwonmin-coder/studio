// Board numbers follow the order of the published design presentations.
export const projects = [
  {
    id: 2, slug: 'banji', name: 'Banji', year: 2024, type: 'Wearable technology', group: 'Electronics',
    cover: 'c2', feature: '2-11', role: 'Independent senior thesis', period: '3 months',
    alt: 'A silver ring with a black digital display and tactile controls along its edge',
    short: 'A music control ring for changing tracks and checking the time mid-workout.',
    points: [[36, 76, 'Time display', 'A dot matrix shows the time across the face of the ring.'], [73, 60, 'Tactile controls', 'Tap to skip a track. Hold the same button to adjust the volume.']],
    intro: 'I wanted to change songs on a run without reaching for my phone or tapping an earbud. Banji puts playback controls where my thumb can find them.',
    chapters: [
      ['Research', 'The missed tap', 'I collected 78 survey responses over two weeks, then compared headphones, earbuds and a ring remote during a run and stretch test. The ring remote produced fewer missed commands. That gave me a reason to explore physical buttons.', [4, 3]],
      ['Prototyping', 'Fitting the finger', 'I sketched different band profiles and modeled a series of adjustable inserts. Clear resin prints let me check the form in my hand and see how much space the controls would take.', [6, 8]],
      ['Interaction', 'One button, two actions', 'A short press moves between tracks. Holding the same control changes the volume. I kept the display focused on the time so it could be read at a glance.', [10, 11]]
    ],
    film:'https://www.youtube.com/watch?v=_YUbFOS8W-A',
    labels:['Banji on the hand','Exploded ring assembly','Survey recruitment and 78 responses','Analysis of listening habits','Run and stretch test','Workout persona','Prototype sketches','Adjustable band models','Clear resin printing, washing and curing','Internal parts and assembly','Physical button mapping','Display and housing','Wearing Banji']
  },
  {
    id: 0, slug: 'beohome', name: 'Beohome 2', year: 2024, type: 'Home security', group: 'Electronics',
    cover: '0-7', feature: '0-8', role: 'Independent concept', period: '3 months',
    alt: 'A ceiling camera with a fluted white shell and recessed black lens',
    short: 'A ceiling camera concept inspired by the visual language of Bang & Olufsen.',
    points: [[36, 49, 'Fluted housing', 'The ribs fan out from the lens like a pair of wings.'],[61, 62, 'Lens hinge','The hinge follows the curve of the shell to keep the profile low.']],
    intro: 'A security camera spends most of its life in plain sight. I studied Bang & Olufsen speakers and turntables to imagine a camera that could feel at home alongside them.',
    chapters: [
      ['Form study','From grille to wing','The radial patterns on a speaker grille led me to a pair of wings around the lens. I used the image of a guardian angel as a starting point for the sketches.',[1,3]],
      ['Development','A quieter profile','I tested side profiles in Blender, looking for a way to tuck the hinge under the ceiling plate. The pivot and the edge of the camera share a curve.',[4,6]],
      ['Finish','Seen from below','The same ribs catch light differently in white, black and gold. I placed the concept in a room to judge its scale from the angle where someone would usually see it.',[7,9]]
    ],
    labels:['Rotating camera study','Bang & Olufsen design references','Brand values','Camera sketches','Blender profile studies','Color, material and finish references','Housing, disk and hinge','Three finish options','Lens and ceiling mount','Camera in a room']
  },
  {
    id: 3, slug: 'xbox', name: 'Xbox Elite', year: 2025, type: 'Physical interface', group: 'Electronics',
    cover:'c3', feature:'3-22', role:'Independent redesign study', period:'3 months',
    alt:'Transparent view of an Xbox Elite Series 2 controller showing internal components',
    short:'A closer look at how players find the controls they can’t see.',
    points:[[34, 35, 'Thumbsticks','A shaped rim gives the thumb a tactile reference.'], [70, 49, 'Control layout','I mapped the path between controls before changing the grip.']],
    intro:'I took apart an Xbox Elite Series 2 to trace the relationship between the parts inside and the controls a player feels. My redesign focused on the sticks, trigger adjustments and rear paddles.',
    chapters:[
      ['Teardown','Under the shell','I laid out the parts and rebuilt the assembly digitally. That let me see where the electronics and shell limited the space available for the hand.',[21,1]],
      ['Interaction','Finding controls by touch','I mapped the inputs needed for everyday tasks such as sending a message. Sketches and motion studies helped me compare the travel and shape of different controls.',[8,10]],
      ['Refinement','A texture for the fingertips','I explored a hexagonal stick profile, horizontal adjustment sliders and a textured rear paddle. The recesses give the fingers a reference point on the hidden side of the controller.',[14,26]]
    ],
    labels:['Project overview','Exploded assembly','Market comparison','Player groups','Competitive player profile','Menu interactions','First startup sequence','Sending messages','Control sketches','Physical interface study','Control motion study','Curved joystick and slider study','Thumbstick rim','Hexagonal joystick and rear paddle study','Paddle texture','Thumbstick profile','Color trend study','Finish variations','Orange finish','Blue finish','Green finish','Component teardown','Transparent top view','Transparent underside','Exploded rear assembly','Rear controls','Final grip and paddle detail']
  },
  {
    id:1, slug:'mavi', name:'MAVI', year:2023, type:'Soft goods', group:'Soft goods',
    cover:'c1', feature:'1-16', role:'Team project', period:'15 units',
    credits:'Designed and made with Romina Grecco and Rebecca Urrutia.',
    alt:'An olive and canvas organizer carrying a water bottle, keys and phone on a running track',
    short:'A bottle carrier that keeps gym essentials together, made in a run of 15.',
    intro:'A bottle, a phone, a set of keys. Every move between machines means picking them all up again. We built a small organizer around the one thing people were already carrying.',
    chapters:[
      ['Observation','Moving between stations','We watched people move through the gym and asked what they did with loose belongings. A phone needed to stay within reach, and keys needed somewhere secure.',[2,5]],
      ['Construction','Working around a cylinder','We tried different proportions, colors and pocket positions. A mesh pocket stretches around the phone while a carabiner holds keys away from the screen.',[10,9]],
      ['Production','From one to fifteen','We made a batch of 15 carriers, promoted them on campus and sold them in person. Sales totaled $405 against $332.26 in costs.',[14,15]]
    ],
    labels:['MAVI bottle carrier','Project overview','Gym observations','User interviews','Survey analysis','Items carried at the gym','Prototypes','Color options','Material references','Pocket and strap details','Materials and hardware','Exterior pattern','Interior construction','Flyer and social campaign','Campus sales','Costs and sales','MAVI on the track','Carrying MAVI']
  },
  {
    id:5, slug:'messenger', name:'Messenger', year:2024, type:'Laptop bag', group:'Soft goods',
    cover:'c5', role:'Independent CMF study', period:'Soft goods',
    alt:'Blue and cream canvas laptop bag with a brown fastening strap',
    intro:'I borrowed the flap and fastening strap of a 1950s messenger bag for a laptop sleeve. Opening the bag turns part of its structure into a support for the computer.',
    chapters:[
      ['References','From archive to campus','I paired vintage fashion references with observations of students setting up at shared tables. The space around the laptop mattered as much as the trip to the library.',[1,2]],
      ['Materials','Choosing the palette','I tested four directions against the same pattern. Blue and cream canvas gave the panels distinct roles, with brown trim picking out the closure.',[12,14]],
      ['Use','An extra fold','The sleeve opens into a stand. The closure keeps the folded panels together when the laptop is packed away.',[15,16]]
    ],
    labels:['Material study','Vintage fashion references','Observations in a shared study space','Pattern sketches','Comradery references','Comradery palette','Opulence references','Opulence palette','Venice references','Venice palette','Manor references','Manor palette','Material variations','Canvas mood board','Selected materials','Laptop stand configuration','Closed messenger bag']
  },
  {
    id:4, slug:'marmon', name:'Marmon', year:2023, type:'Industrial safety', group:'Electronics',
    cover:'c4', role:'Design consultant', period:'6 months',
    credits:'Creative director Cliff Shin · Project manager June Chun · Design lead Luis Hernandez · Design consultants Maher Doni, Romina Grecco, Luis Hernandez, Aditi Mathur and Kyeong Won Min.',
    alt:'A yellow push button surrounded by a radial black pattern',
    intro:'I contributed to a team redesign of two safety devices for Marmon workers. These details show how the team handled the push button, battery markings and indicator lights.',
    chapters:[
      ['Controls','Reading the device','The yellow button gives the finger a target. A light at the center changes state while the battery scale sits directly above it.',[2,3]]
    ],
    labels:['Marmon project brief','Research summary','Battery indicator detail','Push button states']
  },
  {
    id:7, slug:'vacuum', name:'Vacuum study', year:2025, type:'Modeling & rendering', group:'Studies',
    cover:'c7', role:'SolidWorks and KeyShot', period:'3 months',
    alt:'A vacuum with a translucent dust chamber on a black reflective surface',
    intro:'A three-month study of transparent materials. I modeled the vacuum in SolidWorks and used KeyShot to examine how light travels through the shell and across the components inside.',
    chapters:[
      ['Visualization','Inside the housing','A light background reveals the edges of the clear chamber. A dark one brings out the reflections and the profile of the assembly.',[0,1,2]]
    ],
    labels:['Translucent chamber in perspective','Vacuum assembly in profile','Brush head and internal mechanism']
  },
  {
    id:6, slug:'artwork', name:'Fine art', year:2025, type:'Drawing & painting', group:'Studies',
    cover:'6-0', role:'Personal work', period:'6 works',
    alt:'A drawing of a hand casting the shadow of a snake',
    intro:'In these drawings and paintings, a hand casts a snake’s shadow and a phone takes the place of a face. I use familiar objects to tell a second story.',
    chapters:[
      ['Drawing','Light and texture','Graphite studies of shadows, overlapping leaves and the spaces between forms.',[0,5]],
      ['Painting','Objects and identity','A selection of paintings about privacy, reputation and the objects we live with.',[4,1,2,3]]
    ],
    labels:['A hand and its shadow','Still life with a hard hat','Painted composition in pink and yellow','Gore-Fiesta','Privacy and reputation','Plant study']
  }
]
