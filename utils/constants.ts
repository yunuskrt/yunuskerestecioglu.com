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
