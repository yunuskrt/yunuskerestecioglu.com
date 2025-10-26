import Script from 'next/script'
import Head from 'next/head'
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
		<>
			<Script
				strategy='afterInteractive'
				src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}`}
			/>
			<Script id='google-analytics' strategy='afterInteractive'>
				{`
					window.dataLayer = window.dataLayer || [];
					function gtag(){dataLayer.push(arguments);}
					gtag('js', new Date());
					gtag('config', '${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}');
				`}
			</Script>
			<Head>
				<link rel='icon' href='favicon.png' />
			</Head>

			<NextIntlClientProvider
				locale={router.locale}
				messages={pageProps.messages}
				timeZone='Europe/Vienna'
			>
				<MainLayout>
					<Component {...pageProps} />
				</MainLayout>
			</NextIntlClientProvider>
		</>
	)
}
