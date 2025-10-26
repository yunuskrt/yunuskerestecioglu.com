import React from 'react'
import { useTranslations } from 'next-intl'
import Address from './Address'
import Form from './Form'
import SocialMedia from '@/components/socialMedia/SocialMedia'
import { FaLocationDot } from 'react-icons/fa6'
import { FaEnvelope, FaPhone } from 'react-icons/fa'

type Props = {}
const Contact = ({}: Props) => {
	const t = useTranslations('Contact')
	const addressData = [
		{
			icon: FaLocationDot,
			title: t('addressTitle'),
			description: t('addressDescription'),
		},
		{
			icon: FaEnvelope,
			title: t('emailTitle'),
			description: t('emailDescription'),
		},
		{
			icon: FaPhone,
			title: t('phoneTitle'),
			description: t('phoneDescription'),
		},
	]
	return (
		<div className='relative -bottom-15 -mt-15 z-10 px-2'>
			<div
				className='content p-4 md:p-10 lg:p-22 bg-white rounded-2xl shadow-[0px_0px_90px_9px_rgba(0,_0,_0,_0.1)]'
				id='contact'
			>
				<div className='flex flex-col-reverse lg:gap-5 xl:gap-25.75 lg:flex-row justify-between'>
					<div>
						<div>
							<p className='max-lg:hidden section-title'>{t('title')}</p>
						</div>
						<div className='my-8.75 sm:max-lg:flex justify-between items-center'>
							{addressData.map((item, index) => (
								<Address item={item} key={index} />
							))}
						</div>
						<div className='w-full flex max-lg:text-center justify-center max-md:mb-4'>
							<SocialMedia />
						</div>
					</div>
					<div className='w-full overflow-y-scroll py-6.5'>
						<p className='lg:hidden section-title text-center'>{t('title')}</p>
						<Form />
					</div>
				</div>
			</div>
		</div>
	)
}

export default Contact
