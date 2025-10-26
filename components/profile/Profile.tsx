import React from 'react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { FaDownload } from 'react-icons/fa6'
import { Link } from 'react-scroll'

import profilePhoto from '@/public/profile_photo.jpeg'
import SocialMedia from '@/components/socialMedia/SocialMedia'

type Props = {}
const Profile = ({}: Props) => {
	const t = useTranslations('Profile')
	return (
		<div
			className={` mx-2 xxl:mx-0.1 -bottom-20 lg:-bottom-28 z-10 rounded-2xl  drop-shadow-2xl max-xl:mb-5 shadow-white xl:p-28 lg:p-20 md:p-16 sm:p-10 p-4`}
			id='home'
		>
			<div className='flex max-md:flex-col justify-between items-center gap-6'>
				<div className='xxl:max-w-106 w-auto h-auto xxl:max-h-126'>
					<div className='max-w-106 h-117 object-fill overflow-hidden rounded-xl'>
						<Image
							className='bg-hover-color h-[120%] object-cover'
							src={profilePhoto}
							alt=''
						/>
					</div>

					<div className='relative bottom-9'>
						<div className='flex justify-center'>
							<div className='px-6 max-w-66 py-3 z-50 text-center bg-white rounded-[4px] flex justify-center items-center shadow-2xl drop-shadow-2xl shadow-white'>
								<SocialMedia />
							</div>
						</div>
					</div>
				</div>

				<div className='max-sm:w-full w-[33rem]'>
					<p className='text-3xl xxs:text-4xl sm:max-xl:text-5xl xl:text-5xl font-semibold w-full '>
						{t('greeting')}
						<span className='text-nowrap shrink-0 inline-block w-full'>
							Yunus Kerestecioglu
						</span>
					</p>
					<p className='text-xs xxs:text-lg lg:text-[18px] my-6'>
						{t.rich('description', {
							highlight: (chunks) => (
								<span className='bg-highlight'>{chunks}</span>
							),
						})}
					</p>
					<Link
						className='btn xxs:btn-lg px-6 max-xs:px-2 xxs:py-3 btn-primary text-xs xxs:text-[14px] sm:text-[16px]'
						href='#projects'
						to='projects'
						smooth={true}
						duration={1000}
						spy={true}
						offset={-140}
					>
						{t('projectsBtn')}
					</Link>
					<a
						href='/ykerestecioglu_cv.pdf'
						target='_blank'
						rel='noreferrer'
						className='btn xxs:btn-lg px-6 max-xs:px-2 xxs:py-3 hover:border-secondary-color bg-white duration-300 transition-all hover:text-secondary-color  ms-4 text-xs xxs:text-[14px] sm:text-[16px]'
					>
						<FaDownload /> {t('cvBtn')}
					</a>
				</div>
			</div>
		</div>
	)
}

export default Profile
