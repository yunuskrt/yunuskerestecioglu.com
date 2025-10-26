import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import Image from 'next/image'

export default function LocaleSwitcher() {
	const { route, locale } = useRouter()
	const [selectedLocale, setSelectedLocale] = useState(locale || 'en')

	const locales = [
		{ code: 'en', label: 'EN', flag: '/en.svg' },
		{ code: 'tr', label: 'TR', flag: '/tr.svg' },
		{ code: 'fr', label: 'FR', flag: '/fr.svg' },
	]

	return (
		<div className='dropdown dropdown-end'>
			<div
				tabIndex={0}
				role='button'
				className='btn btn-xs py-1 btn-ghost flex items-center text-xs'
			>
				<Image
					src={
						locales.find((l) => l.code === selectedLocale)?.flag || '/en.svg'
					}
					alt='flag'
					width={20}
					height={20}
					className='w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6'
				/>
				<span className='hidden xs:inline'>{selectedLocale.toUpperCase()}</span>
				<svg
					xmlns='http://www.w3.org/2000/svg'
					className='h-4 w-4 opacity-70'
					fill='none'
					viewBox='0 0 24 24'
					stroke='currentColor'
				>
					<path
						strokeLinecap='round'
						strokeLinejoin='round'
						strokeWidth='2'
						d='M19 9l-7 7-7-7'
					/>
				</svg>
			</div>

			<ul
				tabIndex={0}
				className='dropdown-content menu bg-base-100 rounded-box z-[1] w-24 sm:w-32 p-1 shadow'
			>
				{locales.map(({ code, label, flag }) => (
					<li key={code}>
						<Link
							href={route}
							locale={code}
							onClick={() => setSelectedLocale(code)}
							className='flex items-center gap-2 text-xs sm:text-sm'
						>
							<Image
								src={flag}
								alt={`${label} flag`}
								width={20}
								height={20}
								className='w-4 h-4 sm:w-5 sm:h-5'
							/>
							<span className='hidden xs:inline'>{label}</span>
						</Link>
					</li>
				))}
			</ul>
		</div>
	)
}
