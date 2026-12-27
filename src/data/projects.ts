export type ProjectImage = { src: string; alt: string; caption: string }
export type Project = {
  id: string
  slug: string
  name: string
  category: 'Web' | 'Networking' | 'Games' | 'Learning'
  status: string
  summary: string
  overview: string
  contribution: string
  role: string
  platform: string
  technologies: string[]
  features: { title: string; description: string }[]
  development: { title: string; description: string }[]
  repository?: string
  demo?: string
  image?: string
  imageAlt?: string
  imageLabel?: string
  gallery?: ProjectImage[]
  youtube?: string
  video?: string
  videoPoster?: string
  captions?: string
  documentation?: { label: string; url: string }[]
}

export const projects: Project[] = [
  {
    id: 'hari', slug: 'hari-maga-ai', name: 'Hari Maga AI', category: 'Web', status: 'Competition prototype',
    summary: 'A multilingual digital experience for Sri Lankan public services.',
    overview: 'An independent student competition prototype that brings public-service discovery, application preparation, sample appointments and requests together. It supports English, Sinhala and Tamil. The service is a fictional demonstration, not an official government portal.',
    role: 'Lead UI/UX Designer & Frontend Developer', platform: 'Responsive web application',
    contribution: 'Led the interface design and frontend service experiences, collaborating with the team responsible for backend engineering, AI integration and authentication.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Firebase', 'TypeScript', 'Google Gemini'],
    features: [
      { title: 'Multilingual service guidance', description: '35 service guides across English, Sinhala and Tamil, with natural-language guidance and a catalogue-based alternative.' },
      { title: 'Citizen journeys', description: '31 sample workflows for application preparation, tracking, reservations and fictional payments.' },
      { title: 'Officer workspace', description: '11 departmental desks for review, corrections and sample processing, with human-controlled decisions.' },
    ],
    development: [
      { title: 'Define the service experience', description: 'Organize citizen journeys and service information into a clear interface.' },
      { title: 'Build responsive screens', description: 'Implement reusable page styles, navigation and multilingual service experiences.' },
      { title: 'Collaborate and validate', description: 'Integrate frontend workflows with the team and review the competition prototype.' },
    ],
    repository: 'https://github.com/teldigi5-wq/harimaga-ai',
    documentation: [{label:'Local demo guide',url:'https://github.com/teldigi5-wq/harimaga-ai/blob/main/docs/LOCAL-DEMO.md'},{label:'Release evidence',url:'https://github.com/teldigi5-wq/harimaga-ai/blob/main/docs/RELEASE.md'}],
  },
  {
    id: 'network', slug: 'network-studio', name: 'Network Studio', category: 'Networking', status: 'Desktop preview / pilot',
    summary: 'A desktop network learning and packet analysis tool for training new engineers.',
    overview: 'Network Studio connects packet analysis with hands-on networking lessons. It includes an offline classroom edition and a full local workspace for authorized capture, imported traces, protocol analysis and reporting. The Windows WSL pilot requires target-device testing.',
    contribution: 'Designed and implemented the UI/UX and frontend, integrated the Wireshark capture workflow, and tested the Linux build for a project initiated by a teammate.',
    role: 'UI/UX, Frontend & Capture Integration', platform: 'Linux desktop · Windows WSL pilot · Offline classroom',
    technologies: ['Go', 'HTML', 'CSS', 'JavaScript', 'Wireshark', 'dumpcap', 'Linux'],
    image: '/images/projects/network-dashboard.webp',
    imageAlt: 'Network Studio dashboard displaying traffic and protocol statistics',
    gallery: [
      { src:'/images/projects/network-dashboard.webp', alt:'Traffic chart and protocol breakdown in Network Studio',caption:'Dashboard — live and imported traffic analysis' },
      { src:'/images/projects/network-packets.webp', alt:'Packet inspector showing selected DNS query and raw bytes',caption:'Packet inspector — decoded information and hex / ASCII view' },
      { src:'/images/projects/network-map.webp', alt:'Traffic map showing observed communication paths',caption:'Traffic map — observed endpoint connections' },
      { src:'/images/projects/network-training.webp', alt:'Training Studio instructor view and network labs',caption:'Training Studio — guided exercises and labs' },
    ],
    features: [
      {title:'Packet capture and inspection',description:'Authorized capture and PCAP import, expandable protocol headers, filtering and raw frame bytes.'},
      {title:'Traffic visualization',description:'Dashboard charts, traffic map and protocol analysis for understanding observed traffic.'},
      {title:'Training and reports',description:'Offline sample lessons, virtual networking exercises, instructor workflows and PDF report layouts.'},
    ],
    development: [
      {title:'Interface architecture',description:'Create responsive dashboards, inspection tools and classroom navigation.'},
      {title:'Capture integration',description:'Connect the local Go service with Wireshark tools and support controlled packet analysis.'},
      {title:'Verification and delivery',description:'Validate authorized test traffic on Linux and package the classroom and desktop preview. Windows adapter capture remains a pilot validation task.'},
    ],
    repository:'https://github.com/senithkuruvitage/network-studio',
    documentation:[{label:'Releases',url:'https://github.com/senithkuruvitage/network-studio/releases'},{label:'Setup guide',url:'https://github.com/senithkuruvitage/network-studio/blob/main/INSTALL.md'},{label:'Privacy guidance',url:'https://github.com/senithkuruvitage/network-studio/blob/main/SECURITY.md'}],
  },
  {
    id:'ceylon', slug:'ceylon-legacy-of-kingdoms', name:'CEYLON: Legacy of Kingdoms', category:'Games', status:'In development',
    summary:'A historical Sri Lankan strategy game combining settlement management and immersive exploration.',
    overview:'An independently developed Unity game inspired by Sri Lanka’s kingdoms, landscapes and cultural heritage. A Free Kingdom prototype combines real-time strategy and player exploration. The historical campaign and full localization are still under development.',
    role:'Solo Game Designer & Developer',platform:'PC prototype',contribution:'Independently design and develop the gameplay systems, Unity interfaces, world simulation and original heritage-inspired Blender assets.',
    technologies:['Unity 6','C#','URP','Blender','Git'],
    image:'/images/projects/ceylon-heritage.webp',
    imageAlt:'CEYLON development asset preview of a temple and Vatadageya',
    imageLabel:'Development asset preview',
    gallery:[{src:'/images/projects/ceylon-heritage.webp',alt:'Original temple and Vatadageya asset models displayed side by side',caption:'Religion & culture — heritage asset development preview, not gameplay footage'}],
    features:[
      {title:'Strategy and player view',description:'Switch between an overhead strategy camera and first-person exploration of the settlement.'},
      {title:'Settlement simulation',description:'Prototype systems for gathering resources, construction, villagers, agriculture and progression.'},
      {title:'Living world',description:'Terrain, water, vegetation, day/night cycles and heritage-inspired architecture. Historical modes are planned.'},
    ],
    development:[
      {title:'Research and world design',description:'Develop the historical setting, visual language and settlement concepts.'},
      {title:'Gameplay foundation',description:'Implement camera controls, resource management, construction and the Free Kingdom loop in Unity.'},
      {title:'Asset and environment development',description:'Model original architectural elements and refine world visuals, collision and performance.'},
    ],
    repository:'https://github.com/senithkuruvitage/CEYLON-Legacy-of-Kingdoms-unity',
  },
  {
    id:'classora',slug:'classora',name:'CLASSORA',category:'Web',status:'In development',
    summary:'An institute management system exploring class administration, attendance and RFID.',
    overview:'A developing institute-management concept focused on making everyday class administration and attendance workflows easier to manage.',
    role:'System Design & Full-stack Development',platform:'Web application',contribution:'Design the application architecture, interface and full-stack implementation.',
    technologies:['React','TypeScript','PostgreSQL'],
    features:[
      {title:'Class management',description:'Organize institute class administration and associated records.'},
      {title:'Attendance workflows',description:'Explore streamlined attendance tracking and RFID integration.'},
      {title:'Management interface',description:'Design a clear interface for administrative activities.'},
    ],
    development:[
      {title:'Plan workflows',description:'Identify the core class administration and attendance requirements.'},
      {title:'Design application structure',description:'Create frontend components and data models.'},
      {title:'Implement and refine',description:'Develop the management features progressively.'},
    ],
  },
  {
    id:'exit',slug:'the-last-exit',name:'The Last Exit',category:'Games',status:'Playable build v0.9',
    summary:'A top-down survival puzzle game set in a flooded underground research station.',
    overview:'Navigate five floors of an underground research station, collect access cards, reroute power and reach the surface lift before time runs out. The playable Godot project includes difficulty settings and locally saved progression.',
    role:'Game Designer & Developer',platform:'Godot desktop project',
    contribution:'Designed and developed game mechanics, user interface, level design and interactive systems.',
    technologies:['Godot 4','GDScript','Compatibility renderer'],
    image:'/images/projects/last-exit-relay.webp',
    imageAlt:'The Last Exit game running in the Relay Station level',
    gallery:[{src:'/images/projects/last-exit-relay.webp',alt:'Relay Station gameplay showing flooded corridors, cards and creatures',caption:'Relay Station — gameplay on Normal difficulty'}],
    features:[
      {title:'Five-floor campaign',description:'Timed puzzles across Relay Station, Pump Hall, Cold Storage, Turbine Deck and Surface Lift.'},
      {title:'Survival and puzzles',description:'Collect cards, reroute power and navigate rising water with creature encounters on higher difficulties.'},
      {title:'Progression and settings',description:'Local unlocks, best times, difficulty levels, camera modes and sound settings.'},
    ],
    development:[
      {title:'Core puzzle loop',description:'Implement movement, access cards, door relays, timers and level outcomes.'},
      {title:'Environment and enemies',description:'Build floor layouts, flooding, lighting and creature patrol behavior.'},
      {title:'Campaign and testing',description:'Add progression persistence, difficulty options and automated gameplay test suites.'},
    ],
    repository:'https://github.com/senithkuruvitage/the-last-exit',
  },
  {
    id:'c',slug:'c-programming-journey',name:'C Programming Journey',category:'Learning',status:'Learning in progress',
    summary:'A structured record of C programming exercises and computer science foundations.',
    overview:'A personal learning repository documenting C programming fundamentals, exercises and practical software projects, using a terminal-based development workflow.',
    role:'Computer Science Student',platform:'Linux / terminal',contribution:'Practice programming, problem solving and debugging through a progressively organized set of exercises and projects.',
    technologies:['C17','GCC','Git','Vim','Linux'],
    features:[
      {title:'Fundamentals',description:'Practice core C syntax, control flow and problem-solving skills.'},
      {title:'Advanced concepts',description:'Build understanding through progressively challenging programming tasks.'},
      {title:'Practical learning',description:'Keep projects, assessments and learning documentation organized in Git.'},
    ],
    development:[
      {title:'Learn',description:'Study programming concepts and experiment with small examples.'},
      {title:'Practice',description:'Solve exercises and build practical C programs using GCC and Vim.'},
      {title:'Document',description:'Version work in Git and use assessments to identify areas to improve.'},
    ],
    repository:'https://github.com/senithkuruvitage/C_Programming_Journey',
  },
]
