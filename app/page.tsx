import { Button } from '@/components/ui/button';
import { Search, Star } from 'lucide-react';
import Image from 'next/image';
import CircularText from '@/components/CircularText';
import { HouseHeart } from 'lucide-react';
import { Playfair_Display } from 'next/font/google';

const PlayfairDisplayFont = Playfair_Display({
	subsets: ['latin']
});

export default function WineLandingPage() {
	return (
		<div className="min-h-screen  relative overflow-hidden background-gradient-cream">
			{/* Background decorative elements */}
			<div className="absolute inset-0 pointer-events-none">
				{/* Top decorative circles */}
				<div className="absolute top-[81px] left-[39%] overflow-hidden w-32 h-16">
					<div className="absolute w-32 h-32 bg-wine-mauve rounded-full opacity-80"></div>
				</div>
				<div className="absolute top-[81px] left-1/3 overflow-hidden w-32 h-16">
					<div className="absolute w-32 h-32 bg-wine-burgundy rounded-full opacity-80"></div>
				</div>
				{/* <div className="absolute top-20 left-1/2 w-24 h-24 bg-wine-mauve rounded-full opacity-70"></div> */}
				{/* Bottom decorative circles */}
				{/* <div className="absolute bottom-32 left-16 w-40 h-40 bg-wine-mauve rounded-full opacity-60"></div>
				<div className="absolute bottom-20 left-32 w-32 h-32 bg-wine-burgundy rounded-full opacity-70"></div> */}
				{/* Right side large circles */}
				{/* <div className="absolute bottom-0 right-0 w-80 h-80 radial-gradient-mauve rounded-full opacity-50 "></div>
				<div className="absolute bottom-0 right-0 bg-black w-80 h-80 bg-wine-burgundy rounded-full opacity-50 translate-x-1/3 translate-y-1/3"></div>
				<div className="absolute bottom-10 right-20 w-60 h-60 bg-wine-mauve rounded-full opacity-60"></div>
				<div className="absolute bottom-32 right-40 w-40 h-40 bg-wine-light-mauve rounded-full opacity-80"></div> */}
			</div>

			{/* Wavy line decorations */}
			<div className="absolute top-40 left-0 right-0 h-px">
				<svg
					className="w-full h-8"
					viewBox="0 0 1200 32"
					fill="none"
					xmlns="http://www.w3.org/2000/svg"
				>
					<path
						d="M0 16C50 8 100 24 150 16C200 8 250 24 300 16C350 8 400 24 450 16C500 8 550 24 600 16C650 8 700 24 750 16C800 8 850 24 900 16C950 8 1000 24 1050 16C1100 8 1150 24 1200 16"
						stroke="#8B1538"
						strokeWidth="1"
						opacity="0.3"
					/>
				</svg>
			</div>

			<div className="absolute bottom-10 left-0 right-0 h-px">
				<svg
					className="w-full h-8"
					viewBox="0 0 1200 32"
					fill="none"
					xmlns="http://www.w3.org/2000/svg"
				>
					<path
						d="M0 16C50 8 100 24 150 16C200 8 250 24 300 16C350 8 400 24 450 16C500 8 550 24 600 16C650 8 700 24 750 16C800 8 850 24 900 16C950 8 1000 24 1050 16C1100 8 1150 24 1200 16"
						stroke="#8B1538"
						strokeWidth="1"
						opacity="0.3"
					/>
				</svg>
			</div>

			{/* Header */}
			<header className="relative z-10 px-6 py-[30px]">
				<div className="max-w-7xl mx-auto flex items-center justify-between">
					{/* Logo */}
					<div className="flex items-center gap-3">
						<div className="w-6 h-6 bg-wine-burgundy rounded-full flex items-center justify-center">
							<span className="text-white font-bold text-lg">B</span>
						</div>
						<span className="font-semibold text-lg text-gray-900">
							Bru house
						</span>
					</div>

					{/* Navigation */}
					<nav className="hidden md:flex items-center gap-8">
						<a
							href="#"
							className="text-gray-900 font-medium hover:text-wine-burgundy transition-colors"
						>
							HOME
						</a>
						<a
							href="#"
							className="text-gray-900 font-medium hover:text-wine-burgundy transition-colors"
						>
							ABOUT US
						</a>
						<a
							href="#"
							className="text-gray-900 font-medium hover:text-wine-burgundy transition-colors"
						>
							BLOG
						</a>
						<a
							href="#"
							className="text-gray-900 font-medium hover:text-wine-burgundy transition-colors"
						>
							SUPPORT
						</a>
						<a
							href="#"
							className="text-gray-900 font-medium hover:text-wine-burgundy transition-colors"
						>
							CONTACT
						</a>
						{/* Search Icon */}
						<Button
							variant="ghost"
							size="icon"
							className="text-gray-900 hover:text-wine-burgundy"
						>
							<Search className="h-5 w-5" />
						</Button>
					</nav>
				</div>
			</header>

			{/* Main Content */}
			<main className=" relative z-10 px-6 py-12 ">
				<div className="max-w-7xl mx-auto ">
					<div className="relative flex gap-0 items-center ">
						<div className="bg-black w-7xl h-0.5 absolute top-0"></div>
						<div className="bg-black w-7xl h-0.5 absolute bottom-0"></div>
						<div className="bg-black w-0.5 h-full absolute right-0"></div>
						{/* Left Content */}
						<div className="flex-1 flex flex-col justify-between">
							<div className=" space-y-8  ">
								<div className="space-y-6">
									<p className="text-wine-mauve font-medium text-md tracking-widest uppercase">
										Papua new guinea to England
									</p>

									<div className={`${PlayfairDisplayFont.className} space-y-4`}>
										<h1 className="font-playfair text-6xl lg:text-7xl font-bold text-gray-900 leading-tight text-nowrap">
											Coffee delivered
											<br />
											strait to you
											<Star className="inline h-6 w-6 relative top-4 left-1 text-wine-burgundy fill-wine-burgundy" />
										</h1>
										<div className="flex items-center gap-2"></div>
									</div>
								</div>

								<Button
									className="bg-wine-burgundy hover:bg-wine-dark-purple text-white px-8 py-6 text-lg font-semibold rounded-none"
									size="lg"
								>
									GET SAMPLE
								</Button>
							</div>
							<div className="relative w-full h-32  ">
								<div className="absolute -bottom-[104px] right-0 overflow-hidden w-32 h-16">
									<div className="absolute w-32 h-32 bg-wine-mauve rounded-full opacity-80"></div>
								</div>
								<div className="absolute -bottom-[104px] right-20 overflow-hidden w-32 h-16">
									<div className="absolute w-32 h-32 bg-wine-burgundy rounded-full opacity-80"></div>
								</div>
							</div>
						</div>

						{/* center Content */}
						<div className="relative">
							{/* Main Image */}
							<div className="relative">
								<div className="mx-[max(auto, 20px)] w-[434px] h-[644px] bg-transparent rounded-3xl rounded-b-none rounded-t-full  border-black border-2">
									<div className="w-[430px] h-[640px] scale-x-92 scale-y-94  bg-gray-900 rounded-3xl rounded-b-none rounded-t-full overflow-hidden shadow-2xl flex flex-col justify-end">
										<div className="w-[430px] h-[540px]">
											<Image
												src="/elegant-man-holding-wine-glass-in-black-and-white.png"
												alt="Man holding wine glass"
												width={781}
												height={784}
												className=" bottom-0 w-full h-full object-cover grayscale"
											/>
										</div>
									</div>
								</div>
							</div>
						</div>
						{/* Right content */}
						<div className="relative w-44 h-[644px] ">
							{/* Quality Badge */}
							<div>
								<div className="absolute w-44 h-44 top-0 left-0">
									<CircularText
										text="BRU*HOUSE*COFFEE*"
										onHover="speedUp"
										spinDuration={20000}
										className="custom-class "
									/>
									<div className="flex justify-center items-center absolute w-44 h-44 top-0 left-0">
										<HouseHeart
											size={64}
											color="var(--wine-burgundy)"
										/>
									</div>
								</div>
							</div>
							{/* <div className=" mx-auto mt-4 w-32 h-32 bg-white rounded-full border-4 border-wine-mauve flex flex-col items-center justify-center text-center p-2 shadow-lg">
								<span className="text-wine-mauve text-xs font-semibold leading-tight">
									PREMIUM QUALITY
								</span>
								<span className="text-2xl font-bold text-wine-burgundy">
									700ml
								</span>
								<span className="text-wine-mauve text-xs font-semibold leading-tight">
									LOCAL FRESH GRAPES
								</span>
							</div> */}
							<div className="absolute bottom-0 right-0 w-50 h-50 radial-gradient-mauve rounded-full opacity-50 "></div>
							<div className="absolute bottom-0 right-24 w-50 h-50 radial-gradient-burgundy rounded-full opacity-50 "></div>
						</div>

						{/* 						<div className="bg-black w-40 h-0.5 absolute bottom-1"></div> */}
					</div>
				</div>
			</main>

			{/* Bottom Info Section */}
			<section className="relative z-10 mt-16 px-6 py-8 bg-white/50">
				<div className="max-w-7xl mx-auto">
					<div className="relative">
						{/* Left decorative circle */}
						<div className="absolute -left-8 top-1/2 -translate-y-1/2 w-16 h-16 bg-wine-mauve rounded-full opacity-70"></div>

						{/* Right decorative circle */}
						<div className="absolute -right-8 top-1/2 -translate-y-1/2 w-16 h-16 bg-wine-burgundy rounded-full opacity-70"></div>

						<p className="text-gray-700 text-sm leading-relaxed max-w-4xl">
							Lorem ipsum dolor sit amet lux ex consectetur tex joca lorem cool
							ex sectetur adipiscing elit ex lorem nunca accumsan justo te lusto
							aliquam faucibus lorem ipsum dolor sit amet wine ex consectetur
							tex joca lorem cool ex sectetur adipiscing ex lorem ipsum dolor
							sit amet wine
						</p>
					</div>
				</div>
			</section>
		</div>
	);
}
