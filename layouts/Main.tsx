import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import ScrollToTop from './ScrollToTop'

type Props = {
	children: React.ReactNode
}

const MainLayout = ({ children }: Props) => (
	<div data-theme='light' className='relative'>
		<Navbar />
		{children}
		<div className='bg-[#2A374A]'>
			<Footer />
		</div>
		<ScrollToTop />
	</div>
)

export default MainLayout
