import { Code, Video, Camera, Globe, Monitor, Coffee, Zap, MapPin, GraduationCap, Users, Terminal, Smartphone, Database, Cpu, FileCode, Binary } from 'lucide-react';

// --- 1.4 MY ROTATION (Stories/Bubbles) ---
export const stories = [
    { id: 'setup', title: 'My Setup', img: 'from-blue-600 to-blue-800', icon: Monitor },
    { id: 'workflow', title: 'Workflow', img: 'from-purple-600 to-purple-800', icon: Zap },
    { id: 'wrapped', title: 'Stats', img: 'from-green-600 to-green-800', icon: Coffee },
    { id: 'contact', title: 'Contact', img: 'from-gray-200 to-gray-400', icon: Users, isLight: true },
];

// --- 1.3 ON TOUR (Travel Dates) ---
export const tourDates = [
    { id: 1, month: 'AUG', day: '23', city: 'Krakow, PL', event: 'BEST Course on AI', description: 'Neural Networks & Culture' },
    { id: 2, month: 'JUL', day: '22', city: 'Rome, IT', event: 'Solo Backpacking', description: 'History & Pasta' },
    { id: 3, month: 'SEP', day: '21', city: 'Lisbon, PT', event: 'Home Base / University', description: 'Engineering Degree' },
];

// --- 1.2 POPULAR (The 4 Big Albums) ---
export const playlists = [
    {
        id: 'uni',
        title: "University Labs",
        description: "The foundations of Computer Science.",
        category: 'Engineering',

        // --- NOVOS CAMPOS ADICIONADOS ---
        vibe: "The Foundation • Academic Rigor",
        introText: "A collection of the 'raw tapes'—where I learned to think in logic. This album represents my academic journey, focusing on efficiency and clean code.",
        tags: ["C", "C++", "Python", "Java", "Assembly"],
        // -------------------------------

        coverColor: "from-blue-900 to-slate-900",
        imageUrl: "https://tecnico.ulisboa.pt/files/2018/03/template_fotos-18.jpg",
        icon: Terminal,
        type: "Album",
        tracks: [
            {
                id: 'u1',
                title: "Data Structures & Algorithms",
                artist: "feat. C Language",
                time: "2021",
                // src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
                description: "Implementing Linked Lists, Hashmaps, and Binary Trees from absolute scratch. Manual memory management included.",
                image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop",
                lyrics: {
                    verse1: "The Problem",
                    verse1Text: "Standard libraries handle memory for you. But to truly understand efficiency, I had to build storage mechanisms manually. No garbage collection, just pure pointer arithmetic.",
                    chorus: "The Solution",
                    chorusText: "I engineered a custom Memory Allocator and a Red-Black Tree for O(log n) search times. Optimized for cache locality and minimal fragmentation.",
                    verse2: "The Stack",
                    verse2Text: "C Language • Valgrind • GDB • Makefile"
                },
                links: {
                    github: "#",
                    live: null,
                    video: null
                }
            },
            {
                id: 'u2',
                title: "Computer Architecture",
                artist: "feat. Assembly (MIPS)",
                time: "2022",
                description: "Low-level programming. Managing CPU registers, memory stacks, and understanding the hardware-software interface.",
                image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1740&auto=format&fit=crop",
                lyrics: {
                    verse1: "The Problem",
                    verse1Text: "High-level code is slow if you don't understand the hardware. The challenge was to write a kernel scheduler interacting directly with CPU registers.",
                    chorus: "The Solution",
                    chorusText: "Wrote a preemptive multitasker in MIPS Assembly. Handled context switching by manually saving register states to the stack.",
                    verse2: "The Stack",
                    verse2Text: "MIPS Assembly • MARS Simulator • Binary Logic"
                },
                links: {
                    github: "#",
                    live: null,
                    video: null
                }

            },
            {
                id: 'u3',
                title: "Object Oriented Programming",
                artist: "feat. Java",
                time: "2022",
                description: "Building a complex Zoo Management System to master polymorphism, inheritance, and encapsulation patterns."
            },
            {
                id: 'u4',
                title: "Analysis & Synthesis of Algorithms",
                artist: "feat. C++",
                time: "2023",
                description: "Advanced logic: Dynamic Programming, Graph Theory (Dijkstra/Prim), and Big-O complexity analysis."
            },
            {
                id: 'u5',
                title: "Logic Programming",
                artist: "feat. Prolog",
                time: "2023",
                description: "A shift in paradigm. Using declarative programming to solve constraint satisfaction puzzles and AI basics."
            },
            {
                id: 'u6',
                title: "Database Management Systems",
                artist: "feat. SQL",
                time: "2023",
                description: "Designing ER schemas, normalization forms, and writing complex queries for high-performance data retrieval."
            }
        ], extraContent: {
            type: 'timeline',
            heroImage: 'https://www.hotel-aslisboa.pt/wp-content/uploads/sites/349/2021/09/Hotel_AS_Lisboa_IST_slide03.jpg',
            university: 'Instituto Superior Técnico',
            degree: 'BsC Computer Science',
            location: 'Lisbon, Portugal',
            events: [
                {
                    year: '2023/24',
                    semester: 'Year 1',
                    title: 'Hello World',
                    desc: 'Entered Instituto Superior Técnico. Mastered the fundamentals of low-level logic, pointers, and memory management. Built the mental compiler that underpins everything.',
                    stack: ['C', 'Linear Algebra', 'Python', 'Calculus']
                },
                {
                    year: '2024/25',
                    semester: 'Year 2',
                    title: 'The OOP Shift',
                    desc: 'Shifted paradigms to Object-Oriented. Architected a full banking system simulation and tackled advanced Algorithm Design and databases.',
                    stack: ['Java', 'Algorithms', 'SQL', 'HCI']
                },
                {
                    year: '2025/26',
                    semester: 'Year 3',
                    title: 'Full Stack & AI',
                    desc: 'The convergence of theory and application. Bridged the gap between backend logic and AI models while diving deep into distributed systems.',
                    stack: ['Python', 'Machine Learning', 'Networks', 'C++']
                },
                {
                    year: 'Now',
                    semester: 'Current',
                    title: 'The Capstone',
                    desc: 'Leading a team of developers to modernize the student portal infrastructure while mastering the React ecosystem.',
                    stack: ['React', 'Next.js', 'System Design', 'n8n']
                },
            ],

            stats: [
                {
                    label: 'Frontend Arsenal',
                    desc: 'React, Tailwind & Modern JS'
                },
                {
                    label: '"Works on my Machine"',
                    desc: 'Certified 100% Success Rate'
                },
                {
                    label: 'Git Push',
                    desc: '--force (just kidding)'
                }
            ]
        }
    },
    {
        id: 'best',
        title: "BEST Lisbon",
        description: "Web Dev, Leadership & Soft Skills.",
        category: 'Engineering',

        // --- NOVOS CAMPOS ADICIONADOS ---
        vibe: "The Legacy • Leadership",
        introText: "My 'Greatest Hits' in community building. These tracks show how I transformed our digital presence and led a team to deliver high-impact platforms.",
        tags: ["Web Dev", "Team Management", "Rebranding"],
        // -------------------------------

        coverColor: "from-emerald-900 to-green-900",
        imageUrl: "https://bestlisbon-eu.org/images/moments/MW/aMW24-6572.webp",
        icon: Users,
        type: "Album",
        tracks: [
            {
                id: 'b1',
                title: "The Gateway: BEST Lisbon",
                artist: "Full Stack Development",
                time: "2025",
                description: "Orchestrated the digital transformation of BEST Lisbon’s web presence, harmonizing a React frontend with a scalable Node.js backend.",
                image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=2070&auto=format&fit=crop",
                lyrics: {
                    verse1: "The Intro (The Problem)",
                    verse1Text: "Legacy systems were bottlenecking growth and maintenance. The mission: build a modern, high-performance stage for student innovation.",
                    chorus: "The Hook (The Solution)",
                    chorusText: "Engineered a custom CMS and dynamic UI using React and Tailwind CSS. Streamlined content management for non-technical users, boosting update efficiency by 50%.",
                    verse2: "The Master Mix (The Stack)",
                    verse2Text: "React • Node.js • Tailwind CSS • JavaScript • Git"
                },
                links: {
                    github: "#",
                    live: "https://bestlisbon-eu.org/",
                    video: null
                }
            },
            {
                id: 'b2',
                title: "System Symphony: IT Coordination",
                artist: "Agile Leadership & Project Management",
                time: "2025",
                description: "Conducted a team of 5 developers and masterminded logistics for 10+ major tech events and AI workshops.",
                image: "YOUR_IMAGE_URL",
                lyrics: {
                    verse1: "The Backstage (Operations)",
                    verse1Text: "Managed the full project lifecycle for technical initiatives, ensuring seamless execution from soundcheck to performance.",
                    chorus: "The Performance (Impact)",
                    chorusText: "Bridged the gap between complex AI concepts and beginner developers through curated workshops and technical mentorship.",
                    verse2: "Core Genres (Skills)",
                    verse2Text: "Team Leadership • Agile Methodology • Public Speaking • Event Strategy"
                },
                links: {
                    github: null,
                    live: null,
                    video: null
                }
            },
            {
                id: 'b3',
                title: "Visual Rhythm & Motion",
                artist: "Post-Production | DaVinci Resolve",
                time: "2025",
                description: "Crafting the visual identity of BEST Lisbon through high-fidelity storytelling and cinematic post-production.",
                image: "YOUR_IMAGE_URL",
                lyrics: {
                    verse1: "The Sequence (Storytelling)",
                    verse1Text: "Translated community energy into engaging digital content, focusing on pacing, narrative flow, and brand consistency.",
                    chorus: "The Final Cut (Technical)",
                    chorusText: "Utilized DaVinci Resolve for expert-level color grading and motion graphics to amplify recruitment and social engagement.",
                    verse2: "Equipment Room (Tools)",
                    verse2Text: "DaVinci Resolve • Video Strategy • Content Creation • Visual Identity"
                },
                links: {
                    github: null,
                    live: null,
                    video: "#"
                }
            }
        ], extraContent: {
            type: 'best-timeline',
            org: 'BEST Lisbon',
            period: 'Sep 2023 — Present',
            location: 'Lisbon, Portugal',
            heroImage: 'https://i.pinimg.com/1200x/fd/82/23/fd8223fc6a40975fa911cd0512964499.jpg',
            stats: [
                { value: 'Sep 23', label: 'Joined the family' },
                { value: '4', label: 'Roles held' },
                { value: '2', label: 'Countries visited' },
                { value: '10+', label: 'Events together' },
            ],
            chapters: [
                {
                    number: '01',
                    year: 'Sep 2023',
                    role: 'Member',
                    title: 'Joined the Family',
                    desc: "Walked into BEST Lisbon for the first time and immediately felt at home. Got stuck in from day one — learning, helping, meeting people from all over Europe. BEST has a way of pulling you in.",
                    impact: 'Day one',
                    skills: ['Community', 'Teamwork', 'Learning'],
                    upcoming: false,
                    wordImgs: ['https://i.pinimg.com/1200x/56/3d/8d/563d8d2ef6f1aa5772067dd1a0b6e809.jpg'],
                },
                {
                    number: '02',
                    year: '2024',
                    role: 'Web Developer',
                    title: 'Built the BEST Course Platform',
                    desc: "Took ownership of building the BEST Course website — designed it, coded it, shipped it. A clean platform for participants across Europe to discover our events and sign up.",
                    impact: 'Course site shipped',
                    skills: ['React', 'Tailwind CSS', 'Node.js', 'Git'],
                    upcoming: false,
                    wordImgs: [
                        'https://i.pinimg.com/1200x/4d/14/83/4d1483e2fef6837bdc81a992b3a43974.jpg',
                        'https://i.pinimg.com/736x/82/48/f8/8248f889d06c200c1ea0937a3fa5c4b9.jpg',
                    ],
                },
                {
                    number: '03',
                    year: 'Sep 2025',
                    role: 'IT Coordinator',
                    title: 'Led the Tech Side',
                    desc: "Stepped up to lead the IT team — five developers, 10+ events, and a whole lot of logistics. Kept the tech running smoothly so everyone else could focus on what BEST does best: bringing people together.",
                    impact: 'Led team of 5',
                    skills: ['Leadership', 'Agile', 'Mentoring', 'Event Tech'],
                    upcoming: false,
                    wordImgs: [
                        'https://i.pinimg.com/1200x/fd/82/23/fd8223fc6a40975fa911cd0512964499.jpg',
                        'https://i.pinimg.com/1200x/56/3d/8d/563d8d2ef6f1aa5772067dd1a0b6e809.jpg',
                    ],
                },
                {
                    number: '04',
                    year: '2026',
                    role: 'President',
                    title: 'Taking the Lead',
                    desc: "The next chapter. As President of BEST Lisbon the goal is to carry forward what this incredible community has built — and push it further. More events, more people, more impact.",
                    impact: 'Incoming',
                    skills: ['Strategy', 'Vision', 'People', 'Community'],
                    upcoming: true,
                    wordImgs: ['https://i.pinimg.com/1200x/4d/14/83/4d1483e2fef6837bdc81a992b3a43974.jpg'],
                },
            ],
            travels: [
                {
                    city: 'Prague',
                    country: 'Czech Republic',
                    event: 'BEST Course',
                    year: '2024',
                    desc: "A week of engineering challenges, new ideas, and friends from across Europe. The kind of trip that reminds you why BEST exists.",
                },
                {
                    city: 'Brașov',
                    country: 'Romania',
                    event: 'BEST Course',
                    year: '2024',
                    desc: "Mountains, late nights, and brilliant people. Every BEST Course feels like home — just in a different city.",
                },
            ],
        }
    },
    {
        id: 'outer',
        title: "Hands On",
        description: "Commercial Video & Editing.",
        category: 'Video',

        // --- NOVOS CAMPOS ADICIONADOS ---
        vibe: "The Commercial Edit • Storytelling",
        introText: "The commercial sessions. This album highlights my ability to turn raw footage into high-retention content that keeps an audience watching.",
        tags: ["Premiere Pro", "After Effects", "Color Grading"],
        // -------------------------------

        coverColor: "from-red-900 to-orange-900",

        imageUrl: "https://i.pinimg.com/1200x/98/79/ae/9879aeda3f03cfbbdcb9640593042388.jpg",
        icon: Video,
        type: "Album",
        tracks: [
            {
                id: 'o1',
                title: "Outercamp MST Trail",
                artist: "Video Editing",
                time: "2024",
                description: "Created a promotional video for Outercamp 2024, showcasing the event's highlights and activities.",
                image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=2070&auto=format&fit=crop",
                lyrics: {
                    verse1: "The Problem",
                    verse1Text: "BEST Lisbon's old website was outdated and hard to maintain. We needed a modern, responsive platform to showcase our events and projects.",
                    chorus: "The Solution",
                    chorusText: "I spearheaded the redesign using React for a dynamic frontend and Node.js for a robust backend. Implemented a custom CMS for easy content updates by non-technical team members.",
                    verse2: "The Stack",
                    verse2Text: "HTML • Tailwind CSS • JS • Node.js • GIT"
                },
                links: {
                    github: "#",
                    live: null,
                    video: null
                }
            },
            {
                id: 'o2',
                title: "Freelance Video Editing",
                artist: "Video Production",
                time: "2023",
                description: "Provided freelance video editing services for various clients, delivering high-quality promotional content.",
                image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=2070&auto=format&fit=crop",
                links: {
                    github: "#",
                    live: null,
                    video: null
                }
            },
            {
                id: 'o3',
                title: "Outercamp Aftermovie",
                artist: "Video Production",
                time: "2024",
                description: "Edited the official aftermovie for Outercamp 2024, highlighting key moments and testimonials.",
                image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=2070&auto=format&fit=crop",
                links: {
                    github: "#",
                    live: null,
                    video: null
                }
            }
        ]
    },
    {
        id: 'pov',
        title: "Point of View",
        description: "Photography Gallery.",
        category: 'Design',

        // --- NOVOS CAMPOS ADICIONADOS ---
        vibe: "The Unplugged Session • Creativity",
        introText: "My 'B-Sides'. Photography is how I practice composition and light outside of a code editor. No logic, just feeling.",
        tags: ["Sony Alpha", "Lightroom", "Composition"],
        // -------------------------------

        coverColor: "from-stone-600 to-neutral-900",
        imageUrl: "https://i.pinimg.com/736x/92/2b/22/922b22759d6f4860d31cd3b0728ee55d.jpg",
        icon: Camera,
        type: "Album",
        tracks: [
            {
                id: 'usa',
                title: 'United States',
                artist: 'East Coast to West Coast',
                time: '2024',
                description: 'Frames from across the States.',
                image: '/imgs/USA/DSC05916 Large.jpeg',
            },
            {
                id: 'dublin',
                title: 'Dublin',
                artist: 'Ireland',
                time: '2024',
                description: 'Doors, pints, and grey light.',
                image: '/imgs/Dublin/DSC04471 Large.jpeg',
            },
            {
                id: 'madeira',
                title: 'Madeira',
                artist: 'Portugal',
                time: '2023',
                description: 'Atlantic cliffs and laurel forest.',
                image: '/imgs/Madeira/DSC03364 Large.jpeg',
            },
        ],
        extraContent: {
            type: 'editorial-gallery',
            title: 'Point of View',
            subtitle: 'Field notes and frames from the road.',
            series: [
                {
                    id: 'usa',
                    label: 'United States',
                    year: '2024',
                    location: 'East Coast to West Coast',
                    intro: 'Frames from across the States.',
                    photos: [
                        { id: 'usa-1', url: '/imgs/USA/DSC05916 Large.jpeg', caption: 'USA, 01', size: 'feature', thought: 'first light, brooklyn', align: 'bl' },
                        { id: 'usa-2', url: '/imgs/USA/DSC06002 Large.jpeg', caption: 'USA, 02', size: 'half', thought: 'midtown, all noise', align: 'bl' },
                        { id: 'usa-3', url: '/imgs/USA/DSC06269 Large.jpeg', caption: 'USA, 03', size: 'half', thought: 'between coasts', align: 'tr' },
                        { id: 'usa-4', url: '/imgs/USA/DSC06428 Large.jpeg', caption: 'USA, 04', size: 'wide', thought: 'fog day', align: 'tr' },
                        { id: 'usa-5', url: '/imgs/USA/DSC06444 Large.jpeg', caption: 'USA, 05', size: 'tall', thought: 'neon dreams', align: 'br' },
                        { id: 'usa-6', url: '/imgs/USA/DSC06800 Large.jpeg', caption: 'USA, 06', size: 'half', thought: 'open road, no plan', align: 'tl' },
                        { id: 'usa-7', url: '/imgs/USA/DSC06814 Large.jpeg', caption: 'USA, 07', size: 'half', thought: 'scale that doesn\'t fit', align: 'br' },
                        { id: 'usa-8', url: '/imgs/USA/DSC06939 Large.jpeg', caption: 'USA, 08', size: 'wide', thought: 'blink, it\'s gone', align: 'tr' },
                        { id: 'usa-9', url: '/imgs/USA/DSC07086 Large.jpeg', caption: 'USA, 09', size: 'tall', thought: 'last frame home', align: 'bl' },
                    ],
                },
                {
                    id: 'dublin',
                    label: 'Dublin',
                    year: '2024',
                    location: 'Ireland',
                    intro: 'Doors, pints, and grey light.',
                    photos: [
                        { id: 'dub-1', url: '/imgs/Dublin/DSC04471 Large.jpeg', caption: 'Dublin, 01', size: 'feature' },
                        { id: 'dub-2', url: '/imgs/Dublin/DSC04658 Large.jpeg', caption: 'Dublin, 02', size: 'half' },
                        { id: 'dub-3', url: '/imgs/Dublin/DSC04679 Large.jpeg', caption: 'Dublin, 03', size: 'half' },
                        { id: 'dub-4', url: '/imgs/Dublin/DSC04682 Large.jpeg', caption: 'Dublin, 04', size: 'wide' },
                        { id: 'dub-5', url: '/imgs/Dublin/DSC04742 Large.jpeg', caption: 'Dublin, 05', size: 'tall' },
                        { id: 'dub-6', url: '/imgs/Dublin/DSC04761 Large.jpeg', caption: 'Dublin, 06', size: 'half' },
                        { id: 'dub-7', url: '/imgs/Dublin/DSC04762 Large.jpeg', caption: 'Dublin, 07', size: 'half' },
                        { id: 'dub-8', url: '/imgs/Dublin/DSC04887 Large.jpeg', caption: 'Dublin, 08', size: 'feature' },
                    ],
                },
                {
                    id: 'madeira',
                    label: 'Madeira',
                    year: '2023',
                    location: 'Portugal',
                    intro: 'Atlantic cliffs and laurel forest.',
                    photos: [
                        { id: 'mad-1', url: '/imgs/Madeira/DSC03364 Large.jpeg', caption: 'Madeira, 01', size: 'feature' },
                        { id: 'mad-2', url: '/imgs/Madeira/DSC03426 Large.jpeg', caption: 'Madeira, 02', size: 'half' },
                        { id: 'mad-3', url: '/imgs/Madeira/DSC03560 Large.jpeg', caption: 'Madeira, 03', size: 'half' },
                        { id: 'mad-4', url: '/imgs/Madeira/DSC03592 Large.jpeg', caption: 'Madeira, 04', size: 'wide' },
                        { id: 'mad-5', url: '/imgs/Madeira/DSC03816 Large.jpeg', caption: 'Madeira, 05', size: 'tall' },
                        { id: 'mad-6', url: '/imgs/Madeira/DSC03932 Large.jpeg', caption: 'Madeira, 06', size: 'half' },
                        { id: 'mad-7', url: '/imgs/Madeira/DSC04077 Large.jpeg', caption: 'Madeira, 07', size: 'half' },
                    ],
                },
            ],
        }
    }
];