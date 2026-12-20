import { useState } from 'react'
import { questions } from '../data/questions'
import AnatomySkeletons from '../components/AnatomySkeletons'
import OrganLinks from '../components/OrganLinks'
import BlogNews from '../components/BlogNews'
// Framing-page cards are listed here directly so the mental-health data file
// (28 pages) only loads when the section is opened, not on the home page.
const MENTAL_FRAMING_PAGES = [
  {
    "id": "what-is-mental-health",
    "title": "What is mental health?",
    "oneLine": "Mental health is how we think, feel, behave, cope, connect and function day to day — and everyone has it.",
    "icon": "🌱"
  },
  {
    "id": "why-it-happens",
    "title": "Why it happens: brain + body + life",
    "oneLine": "Mental health problems usually come from a combination of brain and body, mind and past experience, and life around us — never one single cause.",
    "icon": "🧩"
  },
  {
    "id": "normal-or-get-help",
    "title": "Normal feelings or time to get help?",
    "oneLine": "Use four checks — duration, intensity, impact and danger — to judge whether a feeling is part of normal life or a sign to seek help.",
    "icon": "🧭"
  },
  {
    "id": "who-can-help",
    "title": "Who can help, and how help works",
    "oneLine": "Different professionals do different jobs — knowing who does what, and what a first assessment involves, makes asking for help much easier.",
    "icon": "🤝"
  }
]

const TABS = [
  { id: 'physical', label: 'Physical Health' },
  { id: 'mental', label: 'Mental Health' },
  { id: 'healthcare', label: 'Healthcare Basics' },
  { id: 'ai-news', label: 'AI news in Healthcare' },
]

export default function Home({ onOrganClick, onQuestionClick, onComparisonClick, onCancerClick, onHeartClick, onKidneyClick, onMentalHealthClick, onMentalSectionClick }) {
  const [activeTab, setActiveTab] = useState('physical')

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Health and Healthcare Explained
          </h1>
          <p className="text-lg text-gray-600">
            Understand how healthcare systems work before you need it
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Medicine tells us how to treat disease. Healthcare tells us how society delivers that treatment.
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-12">
        {/* Tabs */}
        <div role="tablist" className="flex flex-wrap gap-2 mb-12 border-b border-gray-200">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 -mb-px font-semibold border-b-4 transition-colors ${
                  isActive
                    ? 'border-blue-600 text-blue-700'
                    : 'border-transparent text-gray-500 hover:text-gray-800 hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* Physical Health Tab */}
        {activeTab === 'physical' && (
          <div role="tabpanel">
            {/* Anatomy Skeletons */}
            <AnatomySkeletons onOrganClick={onOrganClick} />

            {/* Organ Links */}
            <OrganLinks onOrganClick={onOrganClick} />

            {/* Cancer Education CTA */}
            <section className="bg-gradient-to-r from-red-50 to-orange-50 rounded-lg shadow-md p-8 mb-16 border-2 border-red-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                🎗️ Cancer Explained
              </h2>
              <p className="text-gray-600 mb-6">
                A comprehensive guide for people who suspect they might have cancer. Learn about symptoms, diagnosis,
                treatment options, and financial preparation in the USA and India.
              </p>
              <button
                onClick={onCancerClick}
                className="bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 text-white font-bold py-3 px-8 rounded-lg transition-all shadow-md hover:shadow-lg"
              >
                Learn About Cancer →
              </button>
            </section>

            {/* Heart Health CTA */}
            <section className="bg-gradient-to-r from-pink-50 to-red-50 rounded-lg shadow-md p-8 mb-16 border-2 border-pink-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                ❤️ Heart Health Guide
              </h2>
              <p className="text-gray-600 mb-6">
                Understanding heart disease: risk factors, types, symptoms, screening, treatment options, and living well.
                Includes USA and India cost comparisons and interactive risk assessments.
              </p>
              <button
                onClick={onHeartClick}
                className="bg-gradient-to-r from-pink-600 to-red-600 hover:from-pink-700 hover:to-red-700 text-white font-bold py-3 px-8 rounded-lg transition-all shadow-md hover:shadow-lg"
              >
                Learn About Heart Health →
              </button>
            </section>

            {/* Kidney Health CTA */}
            <section className="bg-gradient-to-r from-cyan-50 to-blue-50 rounded-lg shadow-md p-8 mb-16 border-2 border-cyan-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                💧 Kidney Health Guide
              </h2>
              <p className="text-gray-600 mb-6">
                Understanding kidney disease: function, CKD stages, dialysis, transplant, and living well.
                Includes CKD stage calculator, renal diet guide, and kidney disease treatment options in USA and India.
              </p>
              <button
                onClick={onKidneyClick}
                className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white font-bold py-3 px-8 rounded-lg transition-all shadow-md hover:shadow-lg"
              >
                Learn About Kidney Health →
              </button>
            </section>
          </div>
        )}

        {/* Mental Health Tab */}
        {activeTab === 'mental' && (
          <div role="tabpanel">
            <section className="bg-gradient-to-r from-teal-50 to-emerald-50 rounded-lg shadow-md p-8 mb-10 border-2 border-teal-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                🧠 Mental Health, Explained
              </h2>
              <p className="text-gray-600 mb-6">
                How we think, feel, behave, cope and connect — in plain language for
                non-medical readers. Start with what mental health is and the four checks
                for when to get help, then explore anxiety, depression, stress, sleep,
                grief and more, plus how therapy, medicines, crisis help and recovery work.
              </p>
              <button
                onClick={onMentalHealthClick}
                className="bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white font-bold py-3 px-8 rounded-lg transition-all shadow-md hover:shadow-lg"
              >
                Explore Mental Health →
              </button>
            </section>

            <section className="mb-10">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Start here</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {MENTAL_FRAMING_PAGES.map((page) => (
                    <button
                      key={page.id}
                      onClick={() => onMentalSectionClick(page.id)}
                      className="text-left bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg hover:border-teal-400 transition-all group"
                    >
                      <span className="text-3xl" aria-hidden="true">{page.icon}</span>
                      <h4 className="text-lg font-bold text-gray-900 group-hover:text-teal-700 transition-colors mt-2">
                        {page.title}
                      </h4>
                      <p className="text-sm text-gray-600 mt-1">{page.oneLine}</p>
                    </button>
                  ))}
              </div>
            </section>

            <section className="bg-red-50 border-2 border-red-200 rounded-lg p-6 mb-16">
              <p className="font-bold text-red-900 mb-1">In a crisis right now?</p>
              <p className="text-red-900">
                If you may act on thoughts of harming yourself or someone else, or you
                cannot stay safe, stay with someone you trust if you can and call your
                local emergency number or a local crisis helpline now.{' '}
                <button
                  onClick={() => onMentalSectionClick('in-a-crisis')}
                  className="font-bold underline hover:no-underline"
                >
                  Read the crisis page →
                </button>
              </p>
            </section>
          </div>
        )}

        {/* Healthcare Tab */}
        {activeTab === 'healthcare' && (
          <div role="tabpanel">
            {/* Hero Section */}
            <section className="mb-16 bg-white rounded-lg shadow-md p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                The 10 Major Questions
              </h2>
              <p className="text-gray-600 mb-6">
                To understand how healthcare really works, we need to ask 10 fundamental questions.
                Click on any question to dive deeper.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {questions.map((q) => (
                  <button
                    key={q.id}
                    onClick={() => onQuestionClick(q.id)}
                    className="text-left p-6 bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-lg hover:shadow-lg hover:border-blue-400 transition-all cursor-pointer group"
                  >
                    <div className="flex items-start gap-4">
                      <span className="text-3xl">{q.icon}</span>
                      <div className="flex-1">
                        <div className="text-sm font-semibold text-blue-600 mb-1">
                          Question {q.number}
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-700 transition-colors">
                          {q.title}
                        </h3>
                        <p className="text-sm text-gray-600 mt-2">
                          {q.shortDesc}
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            {/* Country Comparison CTA */}
            <section className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg shadow-md p-8 mb-16">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Compare Healthcare Systems
              </h2>
              <p className="text-gray-600 mb-6">
                How do the USA, UK, India, Germany, and Canada approach healthcare?
                View standardized country profiles and see the differences.
              </p>
              <button
                onClick={onComparisonClick}
                className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white font-bold py-3 px-8 rounded-lg transition-all shadow-md hover:shadow-lg"
              >
                Explore Country Profiles →
              </button>
            </section>

            {/* Patient Journey Example */}
            <section className="bg-white rounded-lg shadow-md p-8 mb-16">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Example: Chest Pain Patient Journey
              </h2>
              <p className="text-gray-600 mb-6">
                Meet John. He develops chest pain. Here's what happens in each country:
              </p>

              <div className="space-y-6">
                {/* USA */}
                <div className="border-l-4 border-blue-500 pl-6 py-2">
                  <h3 className="font-bold text-gray-900 mb-2">🇺🇸 United States</h3>
                  <ol className="text-sm text-gray-600 space-y-1 list-decimal pl-4">
                    <li>Goes to urgent care clinic or ER (or calls 911 if severe)</li>
                    <li>Insurance verification (~15 min)</li>
                    <li>Seen by doctor within 30 min - 1 hour</li>
                    <li>ECG performed (~$500-1,000)</li>
                    <li>If positive: Emergency cardiac catheterization ($20,000-40,000)</li>
                    <li>John's insurance covers 80% → He pays $4,000-8,000 + ER copay</li>
                    <li>Recovery and cardiac rehab (varies by insurance)</li>
                  </ol>
                </div>

                {/* UK */}
                <div className="border-l-4 border-red-500 pl-6 py-2">
                  <h3 className="font-bold text-gray-900 mb-2">🇬🇧 United Kingdom</h3>
                  <ol className="text-sm text-gray-600 space-y-1 list-decimal pl-4">
                    <li>Calls 999 for ambulance (free)</li>
                    <li>Ambulance arrives within 10-15 min</li>
                    <li>Taken to NHS hospital A&E (Accident & Emergency)</li>
                    <li>Seen by doctor within 30-60 min</li>
                    <li>ECG + troponin blood test (free)</li>
                    <li>If positive: Urgent cardiology assessment and treatment</li>
                    <li>John pays: £0</li>
                    <li>Follow-up cardiac rehab (free through NHS)</li>
                  </ol>
                </div>

                {/* India */}
                <div className="border-l-4 border-orange-500 pl-6 py-2">
                  <h3 className="font-bold text-gray-900 mb-2">🇮🇳 India</h3>
                  <ol className="text-sm text-gray-600 space-y-1 list-decimal pl-4">
                    <li>Goes to nearest private hospital (fastest) or public hospital</li>
                    <li>Private hospital: Seen immediately, requires payment upfront</li>
                    <li>ECG (~$50) + troponin (~$20)</li>
                    <li>If positive: Cardiac catheterization (~$3,000-8,000)</li>
                    <li>Stent placement if needed (~$5,000-12,000)</li>
                    <li>John pays: Full amount (unless covered by employer insurance)</li>
                    <li>For most families: Catastrophic expense, may require loans</li>
                    <li>Public hospital: Free but massive wait times</li>
                  </ol>
                </div>

                {/* Germany */}
                <div className="border-l-4 border-yellow-600 pl-6 py-2">
                  <h3 className="font-bold text-gray-900 mb-2">🇩🇪 Germany</h3>
                  <ol className="text-sm text-gray-600 space-y-1 list-decimal pl-4">
                    <li>Calls 112 for ambulance (free)</li>
                    <li>Taken to nearest hospital (public or contracted private)</li>
                    <li>Seen by doctor within 30-45 min</li>
                    <li>ECG + tests (covered by insurance)</li>
                    <li>If positive: Urgent cardiology with possible catheterization</li>
                    <li>John pays: Co-pay capped at 2% of annual income (~€100-300)</li>
                    <li>Hospital stay and follow-up: Covered by insurance</li>
                  </ol>
                </div>

                {/* Canada */}
                <div className="border-l-4 border-red-600 pl-6 py-2">
                  <h3 className="font-bold text-gray-900 mb-2">🇨🇦 Canada</h3>
                  <ol className="text-sm text-gray-600 space-y-1 list-decimal pl-4">
                    <li>Goes to ER or calls 911 for ambulance</li>
                    <li>Triaged by nurse (urgent cases seen first)</li>
                    <li>Seen by ER doctor within 1-2 hours</li>
                    <li>ECG + troponin test (free)</li>
                    <li>If positive: Urgent cardiology referral, catheterization if needed</li>
                    <li>John pays: $0</li>
                    <li>Hospital stay, medications, follow-up rehab: Free through provincial insurance</li>
                  </ol>
                </div>
              </div>
            </section>

            {/* Cost Calculator */}
            <CostCalculator />
          </div>
        )}

        {/* AI News Tab */}
        {activeTab === 'ai-news' && (
          <div role="tabpanel" className="mb-16">
            <BlogNews />
          </div>
        )}

        {/* Footer Info */}
        <section className="bg-gray-100 rounded-lg p-8 text-center">
          <p className="text-gray-600 text-sm">
            This site is an educational tool to help people understand healthcare systems worldwide.
          </p>
          <p className="text-gray-500 text-xs mt-2">
            Data as of 2024. Healthcare systems change; verify current information through official sources.
          </p>
        </section>
      </main>
    </div>
  )
}

function CostCalculator() {
  const [billAmount, setBillAmount] = useState(10000)

  const costs = {
    usa: Math.round(billAmount * 0.35) + 500, // 35% coinsurance + premium contribution
    uk: 0,
    india: billAmount,
    germany: Math.min(Math.round(billAmount * 0.02), 300),
    canada: 0
  }

  return (
    <section className="bg-purple-50 rounded-lg shadow-md p-8 mb-16 border border-purple-200">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Interactive: Hospital Bill Calculator
      </h2>
      <p className="text-gray-600 mb-6">
        You have a hospital bill. What do you actually pay in each country?
      </p>

      <div className="mb-8">
        <label className="block text-sm font-semibold text-gray-700 mb-4">
          Hospital Bill: ${billAmount.toLocaleString()}
        </label>
        <input
          type="range"
          min="1000"
          max="100000"
          step="1000"
          value={billAmount}
          onChange={(e) => setBillAmount(Number(e.target.value))}
          className="w-full h-2 bg-purple-200 rounded-lg appearance-none cursor-pointer"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-2">
          <span>$1,000</span>
          <span>$100,000</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {[
          { country: '🇺🇸 USA', key: 'usa', note: '(with insurance)' },
          { country: '🇬🇧 UK', key: 'uk', note: '(NHS)' },
          { country: '🇮🇳 India', key: 'india', note: '(private)' },
          { country: '🇩🇪 Germany', key: 'germany', note: '(capped)' },
          { country: '🇨🇦 Canada', key: 'canada', note: '(provincial)' }
        ].map(({ country, key, note }) => (
          <div key={key} className="bg-white rounded-lg p-6 text-center border border-purple-200">
            <div className="text-lg font-bold text-gray-900">{country}</div>
            <div className="text-xs text-gray-500 mb-4">{note}</div>
            <div className="text-3xl font-bold text-purple-600 mb-2">
              ${costs[key].toLocaleString()}
            </div>
            <div className="text-xs text-gray-500">
              {Math.round((costs[key] / billAmount) * 100)}% of bill
            </div>
          </div>
        ))}
      </div>

      <p className="text-sm text-gray-600 mt-6 text-center italic">
        USA: Assumes 80% insurance coverage after deductible + premium contributions<br />
        Germany: Capped at 2% of annual income<br />
        UK & Canada: Covered through public system (though funded by taxes)
      </p>
    </section>
  )
}
