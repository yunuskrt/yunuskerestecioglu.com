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
		desc: 'Worked on internal dashboards, improved UI with React & Tailwind.',
		url: 'https://www.sabancidx.com/',
		keywords: ['.NET Core', 'Swagger', 'Figma'],
	},

	{
		date: 'Sep 2023 – May 2024',
		company: 'Siemens',
		role: 'Full-stack Developer',
		context: 'Part-time',
		desc: 'Developed automation solutions, collaborated with cross-functional teams.',
		url: 'https://www.siemens.com/',
		keywords: ['Php', 'HTML', 'CSS', 'JavaScript', 'jQuery', 'MySQL', 'Python'],
	},

	{
		date: 'Dec 2024 – Present',
		company: 'Improva',
		role: 'Technical Consultant',
		context: 'Full-time',
		desc: 'Focusing on scalable SaaS applications using Next.js & Node.js.',
		url: 'https://www.improva.com.tr/en/',
		keywords: ['SAP BTP', 'JavaScript', 'Cloud Integration'],
	},
]
