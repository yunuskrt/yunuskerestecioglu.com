import { IconType } from 'react-icons'

export type AddressType = {
	icon: IconType
	title: string
	description: string
}

export type EducationType = {
	id: number
	title: string
	subtitle: string
	date: string
	url: string
	icon: IconType
}

export type SkillType = {
	id: number
	icon: IconType
	title: string
	skills: string[]
}
