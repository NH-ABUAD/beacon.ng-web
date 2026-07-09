import { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import hero from '../assets/images/hero.png'
import { Megaphone, Presentation, Map as MapIcon, TriangleAlert } from 'lucide-react'
// import crimeMap from '../assets/images/crime-map.png'

// Default/placeholder shape for the "Recent Analysis" stats.
// Everything starts at 0 until the API responds.
const initialStats = {
  reports: { total: 0, high: 0, mid: 0, low: 0, weeklyChange: 0 },
  pending: { total: 0, high: 0, mid: 0, low: 0, weeklyChange: 0 },
  verified: { total: 0, high: 0, mid: 0, low: 0, weeklyChange: 0 },
}

const steps = [
  {
    number: 1,
    icon: Megaphone,
    title: 'REPORT',
    description: 'Submit what you saw with the location and time',
  },
  {
    number: 2,
    icon: Presentation,
    title: 'VERIFICATION',
    description: 'Every report submitted is verified by our team before it goes public',
  },
  {
    number: 3,
    icon: MapIcon,
    title: 'MAP',
    description: 'Reports appear on the live crime map instantly so others can see',
  },
  {
    number: 4,
    icon: TriangleAlert,
    title: 'RESPOND',
    description: 'Security agents use the mapped data to identify zones and act as soon as possible',
  },
]



const Home = () => {
  const [stats] = useState(initialStats)

  return (
    <>
      <Navbar />

      {/* Hero */}
      <div className="shadow-lg mt-20 pt-5 w-[90%] mx-auto rounded-lg bg-white">
        <div className="flex flex-col lg:flex-row items-center gap-10 p-10">
          {/* Left side */}
          <div className="flex-1 pb-15 ">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-9 h-[4px] bg-red-600 inline-block" />
              <h3 className="text-[20px] font-semibold text-[#000080] ">
                REAL-TIME CRIME LOCATION REPORTING
              </h3>
            </div>

            <h1 className=" w-[500px] text-4xl md:text-[60px] font-semibold text-[#202020] mb-6 leading-[70px] tracking-wide">
              Report it. Map it. Respond faster.
            </h1>

            <p className="text-[#00000080] text-[21px] leading-relaxed mb-8 max-w-md">
              The Crime Location Reporting System is a concept for a real-time,
              location-based platform where anyone can report an incident, pin
              it on a map, and help their community see crime-prone areas as
              they emerge — instead of relying on slow, informal word of mouth.
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              <button className="flex items-center gap-2 bg-[#000080] text-white text-[17px] font-semibold px-6 py-3 rounded-md hover:bg-[#000060] transition-colors">
                Report an Incident
                <span aria-hidden="true">→</span>
              </button>
              <button className="border border-[#000080] text-[#000080] text-[17px] font-semibold px-6 py-3 rounded-md hover:bg-[#000080]/5 transition-colors">
                View crime map
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-10  ">
              <div className="flex items-center gap-2">
                <span className="w-4 h-4 rounded-full bg-red-600 inline-block" />
                <span className="text-sm  text-[#000000] text-[17px] font-semibold" style={{ fontFamily: 'Roboto Condensed, sans-serif' }}>HIGH RISK</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-4 h-4 rounded-full bg-amber-400 inline-block" />
                <span className="text-sm  text-[#000000] text-[17px] font-semibold" style={{ fontFamily: 'Roboto Condensed, sans-serif' }}>MEDIUM RISK</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-4 h-4 rounded-full bg-green-500 inline-block" />
                <span className="text-sm  text-[#000000] text-[17px] font-semibold" style={{ fontFamily: 'Roboto Condensed, sans-serif' }}>LOW RISK</span>
              </div>
            </div>
          </div>

          {/* Right side */}
          <div className="flex-1 w-full">
            
          <div className="flex-1 w-full">
            <img
              src={hero}
              alt="Crime location map preview across devices"
              className="w-full h-auto object-contain "
            />
          </div>
          </div>
        </div>
      </div>

      {/* Recent Analysis */}
      <section className="w-[90%] mx-auto mt-20 mb-20">
        <h2 className="text-[40px] font-extrabold text-center text-[#202020] mb-10">
          Recent Analysis
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard
            label="Reports this week"
            value={stats.reports.total}
            high={stats.reports.high}
            mid={stats.reports.mid}
            low={stats.reports.low}
            weeklyChange={stats.reports.weeklyChange}
          />
          <StatCard
            label="Pending this week"
            value={stats.pending.total}
            high={stats.pending.high}
            mid={stats.pending.mid}
            low={stats.pending.low}
            weeklyChange={stats.pending.weeklyChange}
          />
          <StatCard
            label="Verified this week"
            value={stats.verified.total}
            high={stats.verified.high}
            mid={stats.verified.mid}
            low={stats.verified.low}
            weeklyChange={stats.verified.weeklyChange}
          />
        </div>
      </section>

      {/* How it works */}
      <section className="w-[90%] mx-auto mt-20 mb-20">
        <h2 className="text-[40px] font-extrabold text-center text-[#202020]">
          How It Works
        </h2>
        <p className="text-[18px] text-center font-medium mb-10">Learn how our system works in just 4 steps, Start reporting crimes</p>
        
          {/* Step indicator with connecting line */}
        <div className="relative flex justify-between items-center max-w-3xl mx-auto mb-10 px-4">
          <div className="absolute top-1/2 left-4 right-4 h-[1px] bg-gray-300 -translate-y-1/2 z-0" />
          {steps.map((step) => (
            <div
              key={step.number}
              className="relative z-10 w-14 h-14 rounded-full bg-[#000080] text-white flex items-center justify-center font-bold text-xl"
            >
              {step.number}
            </div>
          ))}
        </div>

        {/* Step cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => {
            const Icon = step.icon
            return (
              <div
                key={step.number}
                className="bg-white rounded-lg shadow-md p-6 flex flex-col items-center text-center"
              >
                <Icon className="w-8 h-8 text-[#202020] mb-4" strokeWidth={1.75} />
                <h3 className="text-base font-bold text-[#202020] tracking-wide mb-3">
                  {step.title}
                </h3>
                <p className="text-sm text-[#00000080] leading-relaxed">
                  {step.description}
                </p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Crime Map */}
      <section className="w-[90%] mx-auto mb-20">
        <h2 className="text-[40px] font-extrabold text-center text-[#202020]">
          Crime Map
        </h2>
        <p className="text-[18px] text-center font-medium text-[#00000080] mb-10">
          View the crime happening in different location of the world
        </p>

        

        </section>



      <Footer />
    </>
  )
}

const StatCard = ({ label, value, high, mid, low, weeklyChange }) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 flex items-center justify-between">
      <div>
        <p className="text-[#A7A7A7] text-sm mb-2">{label}</p>
        <p className="text-3xl font-extrabold text-[#202020] mb-2">{value}</p>
        <p className="text-green-600 text-sm font-medium flex items-center gap-1">
          <span aria-hidden="true">↑</span>
          {`+${weeklyChange}% This Week`}
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-red-600 inline-block" />
          <span className="text-sm text-[#202020]">{high}% High</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" />
          <span className="text-sm text-[#202020]">{mid}% Mid</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-green-500 inline-block" />
          <span className="text-sm text-[#202020]">{low}% Low</span>
        </div>
      </div>
    </div>
  )
}

export default Home
