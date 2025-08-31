import React from 'react'
import Profile from '@/components/profile/Profile'
const About = () => <div>About Component</div>
const Work = () => <div>Work Component</div>
const Projects = () => <div>Projects Component</div>
const Contact = () => <div>Contact Component</div>

const Home = () => {
	return (
		<div className='relative'>
			<div className='introduction-profile-background'>
				<div className='content'>
					<Profile />
				</div>
			</div>
			<div className='bg-soft-white pt-30'>
				<About />
			</div>
			<Work />
			<div className='projects-background'>
				<Projects />
			</div>
			<Contact />
		</div>
	)
}

export default Home
