import React, { useState } from 'react'
import { useTranslations } from 'next-intl'
import axios from 'axios'
import { VscSend } from 'react-icons/vsc'

const commonClass =
	'input input-lg border-0 border-b-2 focus:outline-none focus:placeholder:text-secondary-color placeholder:text-[15px] md:placeholder:text-lg focus:border-secondary-color border-shadow-color w-full rounded-none px-0'

type Props = {}
const Form = ({}: Props) => {
	const t = useTranslations('Contact')
	const [toast, setToast] = useState<{
		show: boolean
		type: 'success' | 'error' | ''
		message: string
	}>({
		show: false,
		type: '',
		message: '',
	})
	const alertToast = (type: 'success' | 'error' | '', message: string) => {
		setToast({ show: true, type, message })

		setTimeout(() => {
			setToast({ show: false, type: '', message: '' })
		}, 4000)
	}
	const [loading, setLoading] = useState(false)
	return (
		<div className='mx-2 mt-4 md:mt-0 md:mx-0'>
			<form
				className='flex flex-col gap-5 mt-6'
				onSubmit={async (e) => {
					// prevent refresh
					e.preventDefault()
					// get form data
					const form = e.currentTarget
					const formData = new FormData(form)
					const contactData = Object.fromEntries(formData.entries())
					// send mail
					try {
						setLoading(true)
						await axios.post('/api/v1/mail', contactData)
						// show success alert
						alertToast('success', t('successMsg'))
					} catch (error) {
						// show error alert
						alertToast(
							'error',
							'Failed to send message. Please try again later.'
						)
					} finally {
						setLoading(false)
					}
					// reset form
					form.reset()
				}}
			>
				<input
					name='name'
					type='text'
					placeholder={`${t('nameInput')}*`}
					className={`${commonClass}`}
					required
				/>
				<input
					name='email'
					type='email'
					placeholder={`${t('emailInput')}*`}
					className={`${commonClass}`}
					required
				/>
				<input
					name='location'
					type='text'
					placeholder={`${t('locationInput')}*`}
					className={`${commonClass}`}
					required
				/>
				<input
					name='subject'
					type='text'
					placeholder={`${t('subjectInput')}*`}
					className={`${commonClass}`}
					required
				/>
				<textarea
					rows={4}
					name='message'
					placeholder={`${t('messageInput')}*`}
					className={`${commonClass}`}
					required
				/>
				<button
					type='submit'
					className={`btn gap-3 max-lg:mx-auto ${
						loading ? 'btn-disabled' : 'btn-primary'
					} rounded-sm mt-5 text-[13px] md:text-[16px] w-fit font-semibold lg:mt-12.5 p-2 md:px-4`}
					disabled={loading}
				>
					{t('submitBtn')} <VscSend />
				</button>
			</form>
			{toast.show && (
				<div className={`toast toast-end`}>
					{toast.type === 'success' ? (
						<div className={`alert alert-success p-5`}>
							<span>{toast.message}</span>
						</div>
					) : (
						<div className={`alert alert-error p-5`}>
							<span>{toast.message}</span>
						</div>
					)}
				</div>
			)}
		</div>
	)
}

export default Form
