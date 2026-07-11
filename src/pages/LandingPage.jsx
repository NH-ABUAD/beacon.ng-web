import { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import client1 from '../assets/images/client1.png'
import client2 from '../assets/images/client2.png'
import client3 from '../assets/images/client3.png'
import hero from '../assets/images/hero.png'
import crime_map from '../assets/images/crime_map.png'
import { Megaphone, Presentation, Map as MapIcon, TriangleAlert, Star } from 'lucide-react'

const initialStats = {
  reports: { total: 0, high: 0, mid: 0, low: 0, weeklyChange: 0 },
  pending: { total: 0, high: 0, mid: 0, low: 0, weeklyChange: 0 },
  verified: { total: 0, high: 0, mid: 0, low: 0, weeklyChange: 0 },
}

const steps = [
  { number: 1, icon: Megaphone, title: 'REPORT', description: 'Submit what you saw with the location and time' },
  { number: 2, icon: Presentation, title: 'VERIFICATION', description: 'Every report submitted is verified by our team before it goes public' },
  { number: 3, icon: MapIcon, title: 'MAP', description: 'Reports appear on the live crime map instantly so others can see' },
  { number: 4, icon: TriangleAlert, title: 'RESPOND', description: 'Security agents use the mapped data to identify zones and act as soon as possible' },
]

const testimonials = [
  { image: client1, quote: 'This platform completely changed how safe I feel in my neighborhood. Reporting an incident was quick and simple, and the crime map with real-time alerts kept me informed every step of the way. Highly recommend!', name: 'James Burg', rating: 5 },
  { image: client2, quote: 'Being able to see verified reports before they went public gave me a lot of confidence in the data. It genuinely feels like the community looking out for itself.', name: 'Client Two', rating: 5 },
  { image: client3, quote: 'Simple to use and fast. I reported an incident near my street and saw it reflected on the map within minutes.', name: 'Client Three', rating: 5 },
]

const Home = () => {
  const [stats] = useState(initialStats)
  const [activeReview, setActiveReview] = useState(0)

  const active = testimonials[activeReview]
  const next = testimonials[(activeReview + 1) % testimonials.length]
  

  return (
    <>
      <Navbar />

      {/* Hero */}
      <div className="shadow-lg mt-20 pt-5 w-[92%] sm:w-[90%] mx-auto rounded-lg bg-white">
        <div className="flex flex-col lg:flex-row items-center gap-8 sm:gap-10 p-5 sm:p-8 lg:p-10">
          <div className="flex-1 w-full pb-6 lg:pb-15">
            <div className="flex items-center gap-3 mb-5 sm:mb-6">
              <span className="w-7 sm:w-9 h-[3px] sm:h-[4px] bg-red-600 inline-block shrink-0" />
              <h3 className="text-sm sm:text-base lg:text-[20px] font-semibold text-[#000080]">
                REAL-TIME CRIME LOCATION REPORTING
              </h3>
            </div>

            <h1 className="w-full max-w-[500px] text-3xl sm:text-4xl md:text-5xl lg:text-[60px] font-semibold text-[#202020] mb-5 sm:mb-6 leading-tight lg:leading-[70px] tracking-wide">
              Report it. Map it. Respond faster.
            </h1>

            <p className="text-[#00000080] text-base sm:text-lg lg:text-[21px] leading-relaxed mb-6 sm:mb-8 max-w-md">
              The Crime Location Reporting System is a concept for a real-time,
              location-based platform where anyone can report an incident, pin
              it on a map, and help their community see crime-prone areas as
              they emerge — instead of relying on slow, informal word of mouth.
            </p>

            <div className="flex flex-wrap gap-3 sm:gap-4 mb-6 sm:mb-8">
              <button className="flex items-center gap-2 bg-[#000080] text-white text-sm sm:text-base lg:text-[17px] font-semibold px-5 sm:px-6 py-2.5 sm:py-3 rounded-md hover:bg-[#000060] transition-colors">
                Report an Incident
                <span aria-hidden="true">→</span>
              </button>
              <button className="border border-[#000080] text-[#000080] text-sm sm:text-base lg:text-[17px] font-semibold px-5 sm:px-6 py-2.5 sm:py-3 rounded-md hover:bg-[#000080]/5 transition-colors">
                View crime map
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4 sm:gap-6 lg:gap-10">
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-red-600 inline-block shrink-0" />
                <span className="text-xs sm:text-sm lg:text-[17px] text-[#000000] font-semibold" style={{ fontFamily: 'Roboto Condensed, sans-serif' }}>HIGH RISK</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-amber-400 inline-block shrink-0" />
                <span className="text-xs sm:text-sm lg:text-[17px] text-[#000000] font-semibold" style={{ fontFamily: 'Roboto Condensed, sans-serif' }}>MEDIUM RISK</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-green-500 inline-block shrink-0" />
                <span className="text-xs sm:text-sm lg:text-[17px] text-[#000000] font-semibold" style={{ fontFamily: 'Roboto Condensed, sans-serif' }}>LOW RISK</span>
              </div>
            </div>
          </div>

          <div className="flex-1 w-full">
            <img src={hero} alt="Crime location map preview across devices" className="w-full h-auto object-contain" />
          </div>
        </div>
      </div>

      {/* Recent Analysis */}
      <section className="w-[92%] sm:w-[90%] mx-auto mt-14 sm:mt-16 lg:mt-20 mb-14 sm:mb-16 lg:mb-20">
        <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-extrabold text-center text-[#202020] mb-8 sm:mb-10">
          Recent Analysis
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          <StatCard label="Reports this week" value={stats.reports.total} high={stats.reports.high} mid={stats.reports.mid} low={stats.reports.low} weeklyChange={stats.reports.weeklyChange} />
          <StatCard label="Pending this week" value={stats.pending.total} high={stats.pending.high} mid={stats.pending.mid} low={stats.pending.low} weeklyChange={stats.pending.weeklyChange} />
          <StatCard label="Verified this week" value={stats.verified.total} high={stats.verified.high} mid={stats.verified.mid} low={stats.verified.low} weeklyChange={stats.verified.weeklyChange} />
        </div>
      </section>

      {/* How it works */}
      <section className="w-[92%] sm:w-[90%] mx-auto mt-14 sm:mt-16 lg:mt-20 mb-14 sm:mb-16 lg:mb-20">
        <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-extrabold text-center text-[#202020]">How It Works</h2>
        <p className="text-sm sm:text-base lg:text-[18px] text-center font-medium mb-8 sm:mb-10 px-2">
          Learn how our system works in just 4 steps, Start reporting crimes
        </p>

        <div className="relative flex justify-between items-center max-w-3xl mx-auto mb-8 sm:mb-10 px-2 sm:px-4">
          <div className="absolute top-1/2 left-2 right-2 sm:left-4 sm:right-4 h-[1px] bg-gray-400 -translate-y-1/2 z-0" />
          {steps.map((step) => (
            <div key={step.number} className="relative z-10 w-9 h-9 sm:w-11 sm:h-11 lg:w-14 lg:h-14 rounded-full bg-[#000080] text-white flex items-center justify-center font-bold text-sm sm:text-base lg:text-xl">
              {step.number}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {steps.map((step) => {
            const Icon = step.icon
            return (
              <div key={step.number} className="bg-white rounded-lg shadow-md p-5 sm:p-6 flex flex-col items-center text-center">
                <Icon className="w-7 h-7 sm:w-8 sm:h-8 text-[#0b0a0a] mb-3 sm:mb-4" strokeWidth={1.75} />
                <h3 className="text-sm sm:text-base font-bold text-[#000000] tracking-wide mb-2 sm:mb-3">{step.title}</h3>
                <p className="text-xs sm:text-sm text-[#00000080] leading-relaxed">{step.description}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Crime Map */}
      <section className="w-[92%] sm:w-[90%] mx-auto mb-14 sm:mb-16 lg:mb-25">
        <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-extrabold text-center text-[#202020]">Crime Map</h2>
        <p className="text-sm sm:text-base lg:text-[18px] text-center font-medium text-[#00000080] mb-8 sm:mb-10 px-2">
          View the crime happening in different location of the world
        </p>

        <div className="relative rounded-xl overflow-hidden w-full">
          <img src={crime_map} alt="Crime map showing reported incidents around Lagos" className="w-full h-auto object-cover" />

          <div className="absolute top-2 left-2 sm:top-4 sm:left-4 flex items-center gap-1.5 sm:gap-2 bg-[#223655] px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-green-400 inline-block" />
            <span className="text-white text-[10px] sm:text-xs font-medium">LIVE · Lagos Metro</span>
          </div>

          <div className="absolute top-2 right-2 sm:top-4 sm:right-4 bg-[#223655] px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full">
            <span className="text-white text-[10px] sm:text-xs font-medium">17 reports</span>
          </div>

          <div className="absolute bottom-2 left-2 sm:bottom-4 sm:left-4 flex flex-wrap items-center gap-2 sm:gap-4">
            <div className="flex items-center gap-1 sm:gap-1.5">
              <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-red-500 inline-block" />
              <span className="text-white text-[10px] sm:text-xs">High risk</span>
            </div>
            <div className="flex items-center gap-1 sm:gap-1.5">
              <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-amber-400 inline-block" />
              <span className="text-white text-[10px] sm:text-xs">Medium risk</span>
            </div>
            <div className="flex items-center gap-1 sm:gap-1.5">
              <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-green-400 inline-block" />
              <span className="text-white text-[10px] sm:text-xs">Low risk</span>
            </div>
          </div>
        </div>
      </section>

      {/* Client Reviews */}
<section className="w-[92%] sm:w-[90%] mx-auto mb-16 sm:mb-20 lg:mb-24">
  <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-14">
    {/* Left: quote */}
    <div className="flex-1 text-center lg:text-left">
      <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-semibold text-[#202020] mb-5 sm:mb-6">
        Clients Review
      </h2>
      <p className="text-base sm:text-lg lg:text-[20px] text-[#202020] leading-relaxed mb-5 sm:mb-6 max-w-lg mx-auto lg:mx-0">
        This platform completely changed how safe I feel in my
        neighborhood. Reporting an incident was quick and simple, and
        the crime map with real-time alerts kept me informed every step
        of the way. Highly recommend!
      </p>
      <p className="text-sm sm:text-base lg:text-[17px] font-semibold text-[#202020] mb-2">
        James Burg
      </p>
      <div className="flex items-center justify-center lg:justify-start gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
        ))}
      </div>
    </div>

    {/* Right: 3-photo fan collage */}
    <div className="flex-1 flex justify-center w-full">
      <div className="relative w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[380px] aspect-[370/303]">
        {/* Back layer — color photo, sits behind the sepia one */}
{/* Back layer — color photo, sits behind the sepia one */}
<img
  src={client3}
  alt=""
  aria-hidden="true"
  className="absolute right-4 sm:right-6 md:right-8 lg:right-10 top-[16%] w-[75%] sm:w-[82%] md:w-[88%] lg:w-[90%] h-[68%] object-cover rounded-xl shadow-lg z-10"
/>
{/* Middle layer — sepia photo, right side, full height, in front of client3 */}
<img
  src={client2}
  alt=""
  aria-hidden="true"
  className="absolute right-8 sm:right-14 md:right-20 lg:right-[7.5rem] top-0 mt-4 sm:mt-5 lg:mt-7 w-[48%] sm:w-[52%] lg:w-[55%] h-40 sm:h-52 md:h-60 lg:h-[16.25rem] object-cover rounded-2xl shadow-md z-20"
/>
{/* Front layer — main client photo, largest, on the left */}
<div className="absolute left-0 top-0 w-[60%] h-full rounded-2xl shadow-xl z-30 p-2 sm:p-3">
  <img
    src={client1}
    alt="James Burg, happy client"
    className="w-full h-full object-cover rounded-xl"
  />
</div>
      </div>
    </div>
  </div>
</section>
      <Footer />
    </>
  )
}

const StatCard = ({ label, value, high, mid, low, weeklyChange }) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-5 sm:p-6 flex items-center justify-between gap-4">
      <div>
        <p className="text-[#A7A7A7] text-xs sm:text-sm mb-2">{label}</p>
        <p className="text-2xl sm:text-3xl font-extrabold text-[#202020] mb-2">{value}</p>
        <p className="text-green-600 text-xs sm:text-sm font-medium flex items-center gap-1">
          <span aria-hidden="true">↑</span>
          {`+${weeklyChange}% This Week`}
        </p>
      </div>

      <div className="flex flex-col gap-2 shrink-0">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-red-600 inline-block" />
          <span className="text-xs sm:text-sm text-[#202020]">{high}% High</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-amber-500 inline-block" />
          <span className="text-xs sm:text-sm text-[#202020]">{mid}% Mid</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-green-500 inline-block" />
          <span className="text-xs sm:text-sm text-[#202020]">{low}% Low</span>
        </div>
      </div>
    </div>
  )
}

export default Home