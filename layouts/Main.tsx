import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import ScrollToTop from './ScrollToTop'
import { Geist, Geist_Mono } from 'next/font/google'

const geistSans = Geist({
	variable: '--font-geist-sans',
	subsets: ['latin'],
})

const geistMono = Geist_Mono({
	variable: '--font-geist-mono',
	subsets: ['latin'],
})

type Props = {
	children: React.ReactNode
}

const MainLayout = ({ children }: Props) => (
	<div
		data-theme='light'
		className={`${geistSans.className} ${geistMono.className} relative`}
	>
		<Navbar />
		{children}
		<div className='bg-[#2A374A]'>
			<Footer />
		</div>
		<ScrollToTop />
	</div>
)

export default MainLayout
