import React from 'react'
import { useTranslations } from 'next-intl'
import { Link } from 'react-scroll'
import Logo from './Logo'

const copyrightYear = new Date().getFullYear()

type Props = {}
const Footer = ({}: Props) => {
	const t = useTranslations('Footer')
	const navItems = [
		{ name: t('home'), url: 'Home' },
		{ name: t('about'), url: 'About' },
		{ name: t('work'), url: 'Work' },
		{ name: t('projects'), url: 'Projects' },
		{ name: t('contact'), url: 'Contact' },
	]
	return (
		<div className='pt-25 md:pt-35 pb-15 md:pb-25 content max-2xl:px-3'>
			<div className='flex max-md:flex-col justify-between mx-0 items-center h-full w-full text-neutral-200'>
				<a href='#' className='flex items-center border-0'>
					<Logo className='w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 rounded-lg' />
					<p className='text-3xl sm:text-[32px] my-auto ms-[12px] font-semibold'>
						yunuskerestecioglu
					</p>
				</a>
				<div className='mx-7 max-md:my-7 text-center'>
					{navItems.map((item, index) => (
						<Link
							key={index}
							className='mx-2 group inline-block relative w-fit text-[12px] sm:text-[16px]'
							href={`#${item.url.toLowerCase()}`}
							to={item.url.toLowerCase()}
							smooth={true}
							duration={500}
							offset={-70}
						>
							{item.name}
							<span className='absolute left-0 bottom-0 h-0.5 w-full bg-white scale-x-0 duration-300 group-hover:scale-x-100'></span>
						</Link>
					))}
				</div>
				<p className='text-[12px] sm:text-[16px]'>
					&copy; {copyrightYear} Yunus Kerestecioglu
				</p>
			</div>
		</div>
	)
}

export default Footer
