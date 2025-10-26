import 'swiper/css'
import 'swiper/css/effect-fade'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import '@/styles/globals.css'
import type { AppProps } from 'next/app'
import MainLayout from '@/layouts/Main'
import { NextIntlClientProvider } from 'next-intl'
import { useRouter } from 'next/router'

export default function App({ Component, pageProps }: AppProps) {
	const router = useRouter()
	return (
		<NextIntlClientProvider
			locale={router.locale}
			messages={pageProps.messages}
			timeZone='Europe/Vienna'
		>
			<MainLayout>
				<Component {...pageProps} />
			</MainLayout>
		</NextIntlClientProvider>
	)
}
