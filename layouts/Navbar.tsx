import React, { useEffect, useState } from 'react'
import { useTranslations } from 'next-intl'
import Logo from './Logo'
import { Link } from 'react-scroll'
import LocaleSwitcher from './LocaleSwitcher'

const handleMenuClick = () => {
	if (document.activeElement instanceof HTMLElement) {
		document.activeElement.blur()
	}
}

type Props = {}
const NavBar = ({}: Props) => {
	const t = useTranslations('Navbar')

	const [position, setPosition] = useState(0)
	useEffect(() => {
		const handleScroll = () => {
			setPosition(window.scrollY)
		}
		window.addEventListener('scroll', handleScroll)
		return () => {
			window.removeEventListener('scroll', handleScroll)
		}
	}, [])

	const navItems = [
		{ name: t('home'), url: 'home' },
		{ name: t('about'), url: 'about' },
		{ name: t('work'), url: 'work' },
		{ name: t('projects'), url: 'projects' },
	]
	const menu = navItems.map((nav, index) => (
		<li key={index} onMouseDown={(e) => e.preventDefault()}>
			<Link
				onClick={handleMenuClick}
				to={nav.url.toLowerCase()}
				smooth={true}
				duration={1000}
				spy={true}
				offset={-140}
				className={`hover:text-secondary-color px-5 py-3 mx-1`}
				activeClass='bg-primary-color text-white'
			>
				{nav.name}
			</Link>
		</li>
	))

	return (
		<div
			className={`sticky top-0 ${
				position > 50
					? 'bg-hover-color border-b border-shadow-color'
					: 'bg-white border-white'
			} z-50 transition-all duration-1000`}
		>
			<div className='navbar flex justify-between mx-auto content'>
				<div className='flex items-center justify-between'>
					<div className='dropdown'>
						<div tabIndex={0} role='button' className='btn btn-ghost xl:hidden'>
							<svg
								xmlns='http://www.w3.org/2000/svg'
								className='h-5 w-5'
								fill='none'
								viewBox='0 0 24 24'
								stroke='currentColor'
							>
								<path
									strokeLinecap='round'
									strokeLinejoin='round'
									strokeWidth='2'
									d='M4 6h16M4 12h8m-8 6h16'
								/>
							</svg>
						</div>
						<ul
							tabIndex={0}
							className={`menu menu-lg dropdown-content rounded-box z-10 mt-2 w-[90vw] p-2 shadow font-semibold bg-white text-black`}
						>
							{menu}
						</ul>
					</div>

					<Link
						href='#home'
						to='home'
						smooth={true}
						duration={900}
						className='flex items-center border-0 lg:max-xxl:ps-5'
					>
						{/* <Logo width={50} height={50} className='rounded-lg' /> */}
						<Logo className='w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 rounded-lg' />
						<p className='text-sm xs:text-m sm:text-[32px] my-auto ms-[6px] font-semibold'>
							yunuskerestecioglu
						</p>
					</Link>
				</div>

				<div className='flex items-center'>
					<ul className='hidden xl:flex menu menu-horizontal text-[16px] font-medium md:shrink-0'>
						{menu}
					</ul>
					<p className=''>
						<Link
							className='btn btn-[2px] btn-xs sm:btn-md md:btn-lg btn-primary'
							href='#contact'
							to='contact'
							smooth={true}
							duration={900}
						>
							{t('contact')}
						</Link>
					</p>
					<LocaleSwitcher />
				</div>
			</div>
		</div>
	)
}

export default NavBar
