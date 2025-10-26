import React from 'react'
import { GetStaticPropsContext } from 'next'
import Profile from '@/components/profile/Profile'
import About from '@/components/about/About'
import Work from '@/components/work/Work'
import Projects from '@/components/projects/Projects'
import Contact from '@/components/contact/Contact'

const Home = () => {
	return (
		<div className='relative'>
			<div className='bg-introduction-profile'>
				<div className='content'>
					<Profile />
				</div>
			</div>
			<div className='bg-hover-color pt-30'>
				<About />
			</div>
			<Work />
			<div className='bg-projects'>
				<Projects />
			</div>
			<Contact />
		</div>
	)
}

export default Home

export async function getStaticProps({ locale }: GetStaticPropsContext) {
	return {
		props: {
			messages: (await import(`../messages/${locale}.json`)).default,
		},
	}
}
