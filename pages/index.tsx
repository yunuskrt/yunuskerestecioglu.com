import React from 'react'
import Profile from '@/components/profile/Profile'
import About from '@/components/about/About'
import Work from '@/components/work/Work'
import Projects from '@/components/projects/Projects'
import Contact from '@/components/contact/Contact'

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
