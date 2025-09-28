// Address (Contact)
import { FaLocationDot } from 'react-icons/fa6'
import { FaEnvelope, FaPhone } from 'react-icons/fa'
export const addressData = [
	{
		icon: FaLocationDot,
		title: 'Address',
		description: 'Istanbul, Turkey',
	},
	{
		icon: FaEnvelope,
		title: 'My Email',
		description: 'yunuskrt@gmail.com',
	},
	{
		icon: FaPhone,
		title: 'Call Me Now',
		description: '+90 534 798 06 73',
	},
]

// Footer navigation
export const footerNavItems = [
	{ id: 1, name: 'Home', url: 'Home' },
	{ id: 2, name: 'About', url: 'About' },
	{ id: 3, name: 'Work', url: 'Work' },
	{ id: 4, name: 'Projects', url: 'Projects' },
	{ id: 5, name: 'Contact', url: 'Contact' },
]
// Header navigation
export const headerNavItems = [
	{ id: 1, name: 'Home', url: 'home' },
	{ id: 2, name: 'About', url: 'about' },
	{ id: 3, name: 'Work', url: 'work' },
	{ id: 4, name: 'Projects', url: 'projects' },
]
// Social Icons
import { FaLinkedin, FaGithub, FaSpotify } from 'react-icons/fa'
import { SiLeetcode } from 'react-icons/si'
import { FaLetterboxd } from 'react-icons/fa6'
export const socialIcons = [
	{
		icon: FaLinkedin,
		link: 'https://www.linkedin.com/in/yunus-kerestecio%C4%9Flu-8b6570249/',
	},
	{ icon: FaGithub, link: 'https://github.com/yunuskrt' },
	{ icon: SiLeetcode, link: 'https://leetcode.com/u/ykerestecioglu/' },
	{ icon: FaLetterboxd, link: 'https://letterboxd.com/yunuskrt/' },
	{
		icon: FaSpotify,
		link: 'https://open.spotify.com/user/r9xmlh7mrnvsmbf2q25q4lkfc',
	},
]

// Education
import { GiOpenBook } from 'react-icons/gi'
import { FaUniversity, FaPlaneDeparture } from 'react-icons/fa'
export const educationData = [
	{
		id: 1,
		icon: FaUniversity,
		title: 'Sabanci University',
		subtitle: 'BSc in Computer Science and Engineering',
		date: 'Sep 2019 - Jun 2024',
		url: 'https://www.sabanciuniv.edu/en',
	},
	{
		id: 2,
		icon: FaPlaneDeparture,
		title: 'Université Claude Bernard Lyon I',
		subtitle: 'Erasmus+ in Computer Science and Engineering',
		date: 'Sep 2014 - Jun 2019',
		url: 'https://www.univ-lyon1.fr/',
	},
	{
		id: 3,
		icon: GiOpenBook,
		title: 'Sainté Pulchérie',
		subtitle: 'High School Diploma',
		date: 'Sep 2014 - Jun 2019',
		url: 'https://www.sp.k12.tr',
	},
]

// Skills
export const skillsData = [
	{
		id: 1,
		title: 'Frontend Development',
		skills: [
			'React',
			'Next.js',
			'Vue.js',
			'JavaScript',
			'TypeScript',
			'HTML',
			'CSS',
		],
	},
	{
		id: 2,
		title: 'Backend Development',
		skills: [
			'Node.js',
			'Express',
			'Spring Boot',
			'MongoDB',
			'SQL',
			'Flask',
			'Firebase',
			'PHP',
		],
	},
	{
		id: 3,
		title: 'Database',
		skills: ['MongoDB', 'MySQL', 'PostgreSQL', 'Firebase'],
	},
	{
		id: 4,
		title: 'Mobile Development',
		skills: ['React Native', 'Flutter'],
	},
	{
		id: 5,
		title: 'Languages',
		skills: ['Turkish', 'English', 'French'],
	},
	{
		id: 6,
		title: 'Interests',
		skills: [
			'Software Architecture',
			'Data Engineering',
			'Movies',
			'Music',
			'LEGO',
		],
	},
]

// Work
export const workData = [
	{
		date: 'Jun 2022 – Aug 2022',
		company: 'SabanciDX',
		role: 'Software Engineer',
		context: 'Internship',
		desc: 'Built real-time fleet tracking capabilities by implementing .NET REST APIs with full test coverage and creating user interface designs in Figma.',
		contributions: [
			'Collaborated real-time fleet tracking features for a major Turkish energy firm’s vehicle operations.',
			'REST API with full CRUD support and unit test coverage.',
			'UI design and wireframes.',
		],
		url: 'https://www.sabancidx.com/',
		keywords: [
			'.NET Core',
			'Swagger',
			'Figma',
			'REST API',
			'Unit Testing',
			'UI Design',
		],
	},

	{
		date: 'Sep 2023 – May 2024',
		company: 'Siemens',
		role: 'Full-stack Developer',
		context: 'Part-time',
		desc: 'Delivered digital transformation solutions by building modular enterprise web applications, data pipelines, monitoring tools that optimized factory operations and reduced manual work.',
		contributions: [
			'Part of the digital transformation team delivering a modular enterprise system that digitalized factory operations.',
			'Implemented both user interfaces and backend services.',
			'Production monitoring, error tracking and performance logging.',
			'Automated document read/write tasks with data pipelines.',
		],
		url: 'https://www.siemens.com/',
		keywords: [
			'Php',
			'HTML',
			'CSS',
			'JavaScript',
			'jQuery',
			'MySQL',
			'Python',
			'Datadog',
		],
	},

	{
		date: 'Dec 2024 – Present',
		company: 'Improva',
		role: 'Technical Consultant',
		context: 'Full-time',
		desc: 'Built and managed multi-environment cloud integrations, enabling smooth connectivity, user identity propagation, and access management across BTP, on-premise, and cloud systems.',
		contributions: [
			'Configured multi-environment cloud infrastructure, including service instances, destinations, and authentication flow.',
			'Integrated on-premise and cloud systems via HTTP and RFC protocols.',
			'User identity propagation, transporting the logged-in user’s email from Cloud to on-premise backend services.',
			'Managed user roles and access control across subaccounts in BTP Cloud environment using role collections and IAS identity services.',
			'Maintained technical specifications and documentation.',
		],
		url: 'https://www.improva.com.tr/en/',
		keywords: [
			'SAP BTP',
			'JavaScript',
			'Cloud Integration',
			'Connectivity',
			'DevOps & Environment Management',
		],
	},
]

// Projects
export const projectsData = [
	{
		title: 'yunuskerestecioglu.com',
		date: 'Sep 2025 - Sep 2025',
		keywords: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Responsive Design'],
		description:
			'My personal portfolio website built with Next.js and Tailwind CSS, showcasing my projects, skills, and experience in a clean and responsive design.',
		overview:
			'A personal portfolio website developed using Next.js and TypeScript for a fast and SEO-friendly experience. It features a responsive design with Tailwind CSS, interactive components, and smooth animations to effectively showcase my projects, skills, and professional background.',
		links: [
			{
				label: 'GitHub Repository',
				url: 'https://github.com/yunuskrt/yunuskerestecioglu.com',
			},
		],
	},
	{
		title: 'Lineup',
		date: 'May 2024 - Oct 2024',
		keywords: [
			'Python',
			'Web Scraping',
			'ETL Pipeline',
			'MongoDB',
			'NestJS',
			'REST API',
			'Flutter',
			'Client–Server Architecture',
			'Mobile Development',
		],
		description:
			'A full-stack system with a Python ETL pipeline, NestJS REST API, and Flutter mobile game that consumes scraped soccer data from Transfermarkt for dynamic squad-guessing gameplay.',
		overview:
			'A full-stack system that combines data engineering, backend services, and mobile development. It scrapes soccer data from Transfermarkt with a Python ETL pipeline, stores and processes it in MongoDB, exposes it via a NestJS REST API with filtering capabilities, and powers a Flutter-based mobile game where users guess team lineups.',
		links: [
			{
				label: 'Mobile Repository',
				url: 'https://github.com/yunuskrt/LineupApp',
			},
			{
				label: 'Backend Repository',
				url: 'https://github.com/yunuskrt/LineupAPI',
			},
			{
				label: 'ETL Repository',
				url: 'https://github.com/yunuskrt/LineupScraper',
			},
		],
	},
	{
		title: 'Diplomatic Interactions',
		date: 'Mar 2024 - Jun 2024',
		keywords: ['Next.js', 'Semantic UI', 'Chart.js', 'Responsive Design'],
		description:
			'A web app to visualize diplomatic interactions via cartography, heatmaps, and analytical reports.',
		overview:
			'A web application that visualizes diplomatic interactions between countries through interactive maps, charts, and reports, enabling users to explore relationships by various filters and formats.',
		links: [
			{
				label: 'GitHub Repository',
				url: 'https://github.com/yunuskrt/DiplomaticInteractions',
			},
			{
				label: 'Demo',
				url: 'https://www.globaldiplomacy.net/',
			},
		],
	},
	{
		title: 'Setting Configurator',
		date: 'Jun 2024 - Jun 2024',
		keywords: [
			'Vue.js',
			'Express.js',
			'REST API',
			'Firebase',
			'Token Verification',
			'Concurrency Control',
			'Responsive Design',
		],
		description:
			'A full-stack configuration management app with custom CSS/JavaScript front-end and Firebase Firestore backend, enabling secure, country-specific parameter updates with concurrency control and activity tracking.',
		overview:
			'A configuration management web application built to streamline parameter editing and deployment across multiple countries, ensuring secure updates, concurrency control, and full traceability of user modifications.',
		links: [
			{
				label: 'GitHub Repository',
				url: 'https://github.com/yunuskrt/SettingConfigurator',
			},
			{
				label: 'Demo',
				url: 'https://setting-configurator.vercel.app',
			},
		],
	},
	{
		title: 'Employee Management Dashboard',
		date: 'Aug 2023 - Aug 2023',
		keywords: [
			'PHP',
			'MySQL',
			'AJAX',
			'jQuery',
			'REST API',
			'Semantic UI',
			'Datatables',
			'Highcharts',
		],
		description:
			'A full-stack web application built for corporate project and employee tracking, providing interactive dashboards, skill management, and project assignment with rich data visualizations.',
		overview:
			'A full-stack web application built for corporate project and employee tracking, providing interactive dashboards, skill management, and project assignment with rich data visualizations.',
		links: [
			{
				label: 'GitHub Repository',
				url: 'https://github.com/yunuskrt/UserMgmDashboard',
			},
		],
	},
	{
		title: 'Birthday Tracker',
		date: 'Jun 2024 - Jun 2024',
		keywords: [
			'NestJS',
			'JWT Authentication',
			'Next.js',
			'Bootstrap',
			'MongoDB',
			'Unit Testing',
		],
		description:
			'A birthday tracking app with JWT authentication, providing a secure dashboard for managing and filtering birthday reminders.',
		overview:
			'A web application designed to help users manage and track birthdays of friends and family, featuring authentication, upcoming reminders, and full CRUD support for birthday entries.',
		links: [
			{
				label: 'Github Repository',
				url: 'https://github.com/yunuskrt/BirthdayTracker',
			},
		],
	},
	{
		title: 'Watchlist Picker',
		date: 'Jul 2025 - Jul 2025',
		keywords: [
			'Next.js',
			'Web Scraping',
			'TMDB API',
			'SSE',
			'Theming',
			'TypeScript',
			'REST API',
		],
		description:
			'A web app that scrapes Letterboxd watchlists, integrates TMDB API data, and enables real-time updates with Server-Sent Events and client-side filtering.',
		overview:
			'A web application that enhances movie discovery by scraping a user’s Letterboxd watchlist, enriching it with TMDB data, and providing real-time progress updates and client-side filtering for a personalized experience.',
		links: [
			{
				label: 'GitHub Repository',
				url: 'https://github.com/yunuskrt/WatchlistPicker',
			},
			{
				label: 'Demo',
				url: 'https://watchlist-picker-lime.vercel.app/',
			},
		],
	},
	{
		title: 'World Cup Game API',
		date: 'Feb 2024 - Feb 2024',
		keywords: [
			'Spring Boot',
			'MySQL',
			'REST API',
			'Cron Jobs',
			'Rewards System',
		],
		description:
			'A REST API for a fantasy World Cup game, featuring user management, automated tournament simulations, and leaderboard tracking.',
		overview:
			'A REST API that powers a fantasy World Cup simulation, managing users, tournaments, rankings, and rewards with automated daily simulations.',
		links: [
			{
				label: 'GitHub Repository',
				url: 'https://github.com/yunuskrt/SpringBootWorldCup',
			},
		],
	},
	{
		title: 'Cloud Computing Project',
		date: 'Apr 2023 - May 2023',
		keywords: [
			'Google Cloud Platform',
			'Google Cloud Run',
			'Docker',
			'Virtual Machines',
			'Containerization',
		],
		description:
			'Deployed a full-stack web app on Google Cloud with a Dockerized backend on Cloud Run, MongoDB, and a front-end separately hosted in VMs.',
		overview:
			'A cloud-based web application deployed on Google Cloud, featuring a Dockerized backend on Cloud Run, a MongoDB database on Compute Engine, and a front-end hosted on a VM for scalable and reliable performance.',
		links: [],
	},
]
