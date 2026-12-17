import { mentalHealthParts, mentalHealthPages } from '../data/mentalHealth'
import { ConversationStarter, FourChecksChecker, MythFactCards } from '../components/MentalHealthTools'

function PageCard({ page, onSectionClick }) {
  return (
    <button
      onClick={() => onSectionClick(page.id)}
      className="text-left bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg hover:border-teal-400 transition-all group"
    >
      <div className="flex items-start gap-4">
        <span className="text-3xl" aria-hidden="true">{page.icon}</span>
        <div className="flex-1">
          <h3 className="text-lg font-bold text-gray-900 group-hover:text-teal-700 transition-colors">
            {page.title}
          </h3>
          <p className="text-sm text-gray-600 mt-1">{page.oneLine}</p>
          {page.doctorReview && (
            <p className="text-xs font-semibold text-amber-700 mt-2">
              Flagged for doctor review before publication
            </p>
          )}
        </div>
      </div>
    </button>
  )
}

export default function MentalHealthHub({ onSectionClick, onBack }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-50 to-white">
      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <button onClick={onBack} className="text-teal-700 font-semibold mb-4 hover:underline">
            ← Back to home
          </button>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Mental Health, Explained</h1>
          <p className="text-lg text-gray-600 max-w-3xl">
            How we think, feel, behave, cope and connect — explained in plain language for
            non-medical readers. Start with the framing pages, then explore experiences,
            life stages, and how help and recovery work.
          </p>
          <div className="mt-6 bg-red-50 border-2 border-red-200 rounded-lg p-5 max-w-3xl">
            <p className="font-bold text-red-900 mb-1">In a crisis right now?</p>
            <p className="text-red-900">
              If you may act on thoughts of harming yourself or someone else, or you cannot
              stay safe, stay with someone you trust if you can and call your local emergency
              number or a local crisis helpline now.{' '}
              <button
                onClick={() => onSectionClick('in-a-crisis')}
                className="font-bold underline hover:no-underline"
              >
                Read the crisis page →
              </button>
            </p>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-12">
        {mentalHealthParts.map((part) => {
          const pages = mentalHealthPages.filter((p) => p.part === part.id)
          if (pages.length === 0) return null
          return (
            <section key={part.id} className="mb-14">
              <h2 className="text-2xl font-bold text-gray-900 mb-1">{part.title}</h2>
              <p className="text-gray-600 mb-6">{part.description}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {pages.map((page) => (
                  <PageCard key={page.id} page={page} onSectionClick={onSectionClick} />
                ))}
              </div>
            </section>
          )
        })}

        <FourChecksChecker />
        <MythFactCards />
        <ConversationStarter />

        <section className="bg-gray-100 rounded-lg p-8 text-center">
          <p className="text-gray-600 text-sm">
            Educational content — not medical advice, and not a diagnosis. If you are
            concerned about yourself or someone else, talk to a doctor or another
            qualified professional.
          </p>
        </section>
      </main>
    </div>
  )
}
