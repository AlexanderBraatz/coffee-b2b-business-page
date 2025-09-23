import { Button } from "@/components/ui/button";
import { Search, Star } from "lucide-react";
import Image from "next/image";
import CircularText from "@/components/CircularText";
import { HouseHeart } from "lucide-react";
import {} from "next/font/google";

export default function WineLandingPage() {
  return (
    <div className="background-gradient-cream relative min-h-screen overflow-hidden">
      {/* Background decorative elements */}
      <div className="pointer-events-none absolute inset-0"></div>

      {/* Wavy line decorations */}
      <div className="absolute top-40 right-0 left-0 h-px"></div>

      <div className="absolute right-0 bottom-10 left-0 h-px"></div>

      {/* Header */}
      <header className="relative z-10 px-6 py-[30px]">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="bg-wine-burgundy flex h-6 w-6 items-center justify-center rounded-full">
              <span className="text-lg font-bold text-white">B</span>
            </div>
            <span className="text-lg font-semibold text-gray-900">
              Bru house
            </span>
          </div>

          {/* Navigation */}
          <nav className="hidden items-center gap-8 md:flex">
            <a
              href="#"
              className="hover:text-wine-burgundy font-medium text-gray-900 transition-colors"
            >
              HOME
            </a>
            <a
              href="#"
              className="hover:text-wine-burgundy font-medium text-gray-900 transition-colors"
            >
              ABOUT US
            </a>
            <a
              href="#"
              className="hover:text-wine-burgundy font-medium text-gray-900 transition-colors"
            >
              BLOG
            </a>
            <a
              href="#"
              className="hover:text-wine-burgundy font-medium text-gray-900 transition-colors"
            >
              SUPPORT
            </a>
            <a
              href="#"
              className="hover:text-wine-burgundy font-medium text-gray-900 transition-colors"
            >
              CONTACT
            </a>
            {/* Search Icon */}
            <Button
              variant="ghost"
              size="icon"
              className="hover:text-wine-burgundy text-gray-900"
            >
              <Search className="h-5 w-5" />
            </Button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 px-6 py-9">
        <div className="mx-auto max-w-7xl">
          <div className="relative flex items-center gap-0">
            <div className="absolute top-0 left-2 h-0.5 w-7xl bg-black"></div>
            <div className="absolute bottom-0 left-2 h-0.5 w-7xl bg-black"></div>
            <div className="absolute right-0 h-full w-0.5 bg-black"></div>
            <div className="absolute -right-2 h-full w-0.5 bg-black"></div>
            <div className="absolute bottom-0 -left-100 z-10 h-0.5 w-2xl bg-black"></div>
            <div className="absolute top-0 -left-100 z-10 h-0.5 w-2xl bg-black"></div>

            {/* Left Content */}
            <div className="relative flex h-[649px] flex-0 flex-col justify-between">
              {/* decorative circles on top */}
              <div className="absolute -top-[64px] right-[35px] h-16 w-32 overflow-hidden">
                <div className="bg-wine-mauve absolute h-32 w-32 rounded-full opacity-80"></div>
              </div>
              <div className="absolute -top-[64px] right-[115px] h-16 w-32 overflow-hidden">
                <div className="bg-wine-burgundy absolute h-32 w-32 rounded-full opacity-80"></div>
              </div>
              <div className="relative -top-[9px]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="640"
                  height="40"
                  viewBox="0 0 640 40"
                >
                  {/* <!-- midline at y=20, amplitude ≈10, wavelength ≈80 --> */}
                  <path
                    d="M 0 10 
C 20 10 20 30 40 30
C 60 30 60 10 80 10
C 100 10 100 30 120 30
C 140 30 140 10 160 10
C 180 10 180 30 200 30
C 220 30 220 10 240 10
C 260 10 260 30 280 30
C 300 30 300 10 320 10
C 340 10 340 30 360 30
C 380 30 380 10 400 10
C 420 10 420 30 440 30
C 460 30 460 10 480 10
C 500 10 500 30 520 30
C 540 30 540 10 560 10
C 580 10 580 30 600 30
C 620 30 620 10 640 10
"
                    fill="none"
                    stroke="#222"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div className="space-y-8">
                <div className="space-y-6">
                  <p className="text-wine-mauve text-md relative -top-1.5 font-medium tracking-widest uppercase">
                    From: Papua new guinea to: England
                  </p>

                  <div className={`space-y-4`}>
                    <h1 className="font-display text-6xl leading-tight font-bold text-nowrap text-gray-900 lg:text-7xl">
                      Coffee delivered
                      <br />
                      strait to you
                      <Star className="text-wine-burgundy fill-wine-burgundy relative top-4 left-1 inline h-6 w-6" />
                    </h1>
                    <div className="flex items-center gap-2"></div>
                  </div>
                </div>

                <Button
                  className="bg-wine-burgundy hover:bg-wine-dark-purple rounded-none px-8 py-6 text-lg font-semibold text-white"
                  size="lg"
                >
                  GET SAMPLE
                </Button>
              </div>
              <div className="relative h-32 w-full">
                <div className="absolute right-0 bottom-[2px] h-16 w-32 overflow-hidden">
                  <div className="bg-wine-mauve absolute h-32 w-32 rounded-full opacity-80"></div>
                </div>
                <div className="absolute right-20 bottom-[2px] h-16 w-32 overflow-hidden">
                  <div className="bg-wine-burgundy absolute h-32 w-32 rounded-full opacity-80"></div>
                </div>
              </div>
            </div>
            {/* center Content */}
            <div className="relative">
              {/* Main Image */}
              <div className="relative">
                <div className="mx-[max(auto, 20px)] h-[649px] w-[434px] rounded-3xl rounded-t-full rounded-b-none border-2 border-black bg-transparent">
                  <div className="bg-coffee-contrast flex h-[645px] w-[430px] scale-x-92 scale-y-94 flex-col justify-end overflow-hidden rounded-3xl rounded-t-full rounded-b-none shadow-2xl">
                    <div className="h-[540px] w-[430px]">
                      <Image
                        src="/elegant-man-holding-wine-glass-in-black-and-white.png"
                        alt="Man holding wine glass"
                        width={781}
                        height={784}
                        className="bottom-0 h-full w-full object-cover grayscale"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Right content */}
            <div className="relative h-[649px] w-44 flex-1">
              {/* Quality Badge */}
              <div>
                <div className="absolute top-0 left-0 h-44 w-44">
                  <CircularText
                    text="BRU*HOUSE*COFFEE*"
                    onHover="speedUp"
                    spinDuration={200}
                    className="custom-class"
                  />
                  <div className="absolute top-0 left-0 flex h-44 w-44 items-center justify-center">
                    {/* <HouseHeart
                      className="absolute opacity-60"
                      size={64}
                      color="var(--wine-burgundy)"
                      fill="var(--coffee-contrast)"
                    />
                    <HouseHeart
                      className="absolute"
                      size={64}
                      color="var(--wine-burgundy)"
                    /> */}
                    <div className="overflow-hidden rounded-xl">
                      <Image
                        src="/logo.jpg"
                        alt="logo"
                        width={94}
                        height={84}
                        className="bottom-0 h-full w-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
              {/* <div className="radial-gradient-mauve absolute right-0 bottom-0 h-50 w-50 rounded-full opacity-50"></div>
              <div className="radial-gradient-burgundy absolute right-24 bottom-0 h-50 w-50 rounded-full opacity-50"></div> */}
            </div>
          </div>
          <div className="relative flex items-center gap-0">
            <div className="radial-gradient-mauve absolute right-0 bottom-0 z-10 h-72 w-72 rounded-full opacity-50"></div>
            <div className="radial-gradient-burgundy absolute right-24 bottom-0 z-10 h-72 w-72 rounded-full opacity-50"></div>

            <div className="absolute bottom-0 left-2 z-10 h-0.5 w-full bg-black"></div>
            <div className="absolute bottom-0 -left-100 z-10 h-0.5 w-2xl bg-black"></div>
            <div className="h-[103px] min-w-[640px] flex-0 flex-col justify-between">
              <div className="absolute top-0 left-0 z-10 h-[103px] w-32 overflow-hidden">
                <div className="bg-wine-mauve absolute -top-16 -left-16 h-32 w-32 rounded-full opacity-80"></div>
              </div>
              <div className="absolute top-0 left-0 z-10 h-[103px] w-32 overflow-hidden">
                <div className="bg-wine-burgundy absolute -bottom-16 -left-16 h-32 w-32 rounded-full opacity-80"></div>
              </div>
              <Image
                src="/sunset-over-lush-green-hills-and-coffee-plantation-photo-min-2.jpg"
                alt="Man holding wine glass"
                width={1309}
                height={495}
                className="bottom-0 h-full w-full object-cover grayscale"
              />
            </div>
            {/* Right Content */}
            <div className="absolute right-0 h-full w-0.5 bg-black"></div>
            <div className="absolute -right-2 h-full w-0.5 bg-black"></div>
            <div className="relative h-[103px] flex-1 flex-col justify-between overflow-hidden">
              <div className="absolute left-0 h-full w-0.5 bg-black"></div>

              <div className="relative -top-[9px]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="640"
                  height="40"
                  viewBox="0 0 640 40"
                >
                  {/* <!-- midline at y=20, amplitude ≈10, wavelength ≈80 --> */}
                  <path
                    d="M 0 10 
C 20 10 20 30 40 30
C 60 30 60 10 80 10
C 100 10 100 30 120 30
C 140 30 140 10 160 10
C 180 10 180 30 200 30
C 220 30 220 10 240 10
C 260 10 260 30 280 30
C 300 30 300 10 320 10
C 340 10 340 30 360 30
C 380 30 380 10 400 10
C 420 10 420 30 440 30
C 460 30 460 10 480 10
C 500 10 500 30 520 30
C 540 30 540 10 560 10
C 580 10 580 30 600 30
C 620 30 620 10 640 10
"
                    fill="none"
                    stroke="#222"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div className="relative -top-[9px]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="640"
                  height="40"
                  viewBox="0 0 640 40"
                >
                  {/* <!-- midline at y=20, amplitude ≈10, wavelength ≈80 --> */}
                  <path
                    d="M 0 10 
C 20 10 20 30 40 30
C 60 30 60 10 80 10
C 100 10 100 30 120 30
C 140 30 140 10 160 10
C 180 10 180 30 200 30
C 220 30 220 10 240 10
C 260 10 260 30 280 30
C 300 30 300 10 320 10
C 340 10 340 30 360 30
C 380 30 380 10 400 10
C 420 10 420 30 440 30
C 460 30 460 10 480 10
C 500 10 500 30 520 30
C 540 30 540 10 560 10
C 580 10 580 30 600 30
C 620 30 620 10 640 10
"
                    fill="none"
                    stroke="#222"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div className="relative -top-[9px]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="640"
                  height="40"
                  viewBox="0 0 640 40"
                >
                  {/* <!-- midline at y=20, amplitude ≈10, wavelength ≈80 --> */}
                  <path
                    d="M 0 10 
C 20 10 20 30 40 30
C 60 30 60 10 80 10
C 100 10 100 30 120 30
C 140 30 140 10 160 10
C 180 10 180 30 200 30
C 220 30 220 10 240 10
C 260 10 260 30 280 30
C 300 30 300 10 320 10
C 340 10 340 30 360 30
C 380 30 380 10 400 10
C 420 10 420 30 440 30
C 460 30 460 10 480 10
C 500 10 500 30 520 30
C 540 30 540 10 560 10
C 580 10 580 30 600 30
C 620 30 620 10 640 10
"
                    fill="none"
                    stroke="#222"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div className="relative -top-[9px]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="640"
                  height="40"
                  viewBox="0 0 640 40"
                >
                  {/* <!-- midline at y=20, amplitude ≈10, wavelength ≈80 --> */}
                  <path
                    d="M 0 10 
C 20 10 20 30 40 30
C 60 30 60 10 80 10
C 100 10 100 30 120 30
C 140 30 140 10 160 10
C 180 10 180 30 200 30
C 220 30 220 10 240 10
C 260 10 260 30 280 30
C 300 30 300 10 320 10
C 340 10 340 30 360 30
C 380 30 380 10 400 10
C 420 10 420 30 440 30
C 460 30 460 10 480 10
C 500 10 500 30 520 30
C 540 30 540 10 560 10
C 580 10 580 30 600 30
C 620 30 620 10 640 10
"
                    fill="none"
                    stroke="#222"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Info Section */}
      <section className="relative z-10 mt-16 bg-white/50 px-6 py-8">
        <div className="mx-auto max-w-7xl">
          <div className="relative">
            {/* Left decorative circle */}
            {/* <div className="bg-wine-mauve absolute top-1/2 -left-8 h-16 w-16 -translate-y-1/2 rounded-full opacity-70"></div> */}

            {/* Right decorative circle */}
            {/* <div className="bg-wine-burgundy absolute top-1/2 -right-8 h-16 w-16 -translate-y-1/2 rounded-full opacity-70"></div> */}

            <p className="max-w-4xl text-sm leading-relaxed text-gray-700">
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
