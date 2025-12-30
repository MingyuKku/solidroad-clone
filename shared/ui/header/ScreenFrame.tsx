import Icon from '@/shared/assets/icons'
import { IconNames } from '@/shared/constants/enums'

const ScreenFrame = () => {
	return (
		<div className='frame relative z-40'>
			<div className='bg-achromatic-0 fixed top-0 left-0 h-4 w-full'>
				<Icon
					name={IconNames.QUARTER}
					fill='var(--color-achromatic-0)'
					width={16}
					className='absolute top-4 left-4 z-10 rotate-180'
				/>
				<Icon
					name={IconNames.QUARTER}
					fill='var(--color-achromatic-0)'
					width={16}
					className='absolute top-4 right-4 z-10 -rotate-90'
				/>
			</div>
			<div className='bg-achromatic-0 fixed bottom-0 left-0 h-4 w-full'>
				<Icon
					name={IconNames.QUARTER}
					fill='var(--color-achromatic-0)'
					width={16}
					className='absolute bottom-full left-4 z-10 rotate-90'
				/>
				<Icon
					name={IconNames.QUARTER}
					fill='var(--color-achromatic-0)'
					width={16}
					className='absolute right-4 bottom-full z-10 rotate-0'
				/>
			</div>
			<div className='bg-achromatic-0 h-viewport fixed top-0 left-0 w-4' />
			<div className='bg-achromatic-0 h-viewport fixed top-0 right-0 w-4' />
		</div>
	)
}

export default ScreenFrame
