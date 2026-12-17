import { useState } from 'react'
import { mentalHealthPages } from '../data/mentalHealth'

function Quiz({ page }) {
  const [answers, setAnswers] = useState({})
  const answered = Object.keys(answers).length
  const correct = page.quiz.filter((q, i) => answers[i] === q.answer).length

  return (
    <section className="bg-white rounded-lg shadow-md p-8 mb-10 border border-teal-200">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Check your understanding</h2>
      <div className="space-y-8">
        {page.quiz.map((q, qi) => (
          <div key={q.q}>
            <p className="font-semibold text-gray-900 mb-3">
              {qi + 1}. {q.q}
            </p>
            <div className="space-y-2">
              {q.options.map((option, oi) => {
                const chosen = answers[qi] === oi
                const revealed = answers[qi] !== undefined
                const isRight = oi === q.answer
                return (
                  <button
                    key={option}
                    onClick={() => setAnswers((a) => ({ ...a, [qi]: oi }))}
                    className={`block w-full text-left px-4 py-3 rounded-lg border transition-colors ${
                      revealed && isRight
                        ? 'bg-green-50 border-green-500 text-green-900 font-semibold'
                        : chosen
                          ? 'bg-red-50 border-red-400 text-red-900'
                          : 'bg-white border-gray-300 text-gray-700 hover:border-teal-400'
                    }`}
                  >
                    {option}
                  </button>
                )
              })}
            </div>
            {answers[qi] !== undefined && (
              <p className="text-sm text-gray-600 mt-3">{q.explanation}</p>
            )}
          </div>
        ))}
      </div>
      {answered === page.quiz.length && (
        <p className="mt-8 font-bold text-teal-800" role="status">
          You scored {correct} of {page.quiz.length}.
          {correct === page.quiz.length
            ? ' Nicely done.'
            : ' The explanations above are the part worth remembering.'}
        </p>
      )}
    </section>
  )
}

export default function MentalHealthContent({ sectionId, onBack, onSectionClick }) {
  const page = mentalHealthPages.find((p) => p.id === sectionId)

  if (!page) {
    return (
      <div className="min-h-screen bg-gray-50">
        <main className="max-w-4xl mx-auto px-4 py-12">
          <button onClick={onBack} className="text-teal-700 font-semibold mb-6 hover:underline">
            ← Back to Mental Health
          </button>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Page not found</h1>
          <p className="text-gray-600">This mental-health page does not exist yet.</p>
        </main>
      </div>
    )
  }

  const related = (page.related || [])
    .map((id) => mentalHealthPages.find((p) => p.id === id))
    .filter(Boolean)

  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-50 to-white">
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <button onClick={onBack} className="text-teal-700 font-semibold mb-4 hover:underline">
            ← Back to Mental Health
          </button>
          <div className="flex items-start gap-4">
            <span className="text-5xl" aria-hidden="true">{page.icon}</span>
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">{page.title}</h1>
              <p className="text-lg text-gray-600">{page.oneLine}</p>
              {page.doctorReview && (
                <p className="inline-block mt-3 text-xs font-semibold bg-amber-100 text-amber-800 rounded-full px-3 py-1">
                  Flagged for doctor review before publication
                </p>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-12">
        {/* Quick-reference card */}
        <section className="bg-white rounded-lg shadow-md p-8 mb-10 border-2 border-teal-200">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Quick reference</h2>
          <p className="text-gray-700 mb-5">{page.card.feelsLike}</p>

          <h3 className="font-bold text-gray-900 mb-2">What it can look like</h3>
          <ul className="list-disc pl-5 text-gray-700 space-y-1 mb-5">
            {page.card.looksLike.map((item) => <li key={item}>{item}</li>)}
          </ul>

          <h3 className="font-bold text-gray-900 mb-2">Who can help</h3>
          <p className="text-gray-700 mb-5">{page.card.whoCanHelp}</p>

          <h3 className="font-bold text-gray-900 mb-2">How it is usually assessed</h3>
          <p className="text-gray-700 mb-5">{page.card.assessed}</p>

          <h3 className="font-bold text-gray-900 mb-2">Looking after it day to day</h3>
          <ul className="list-disc pl-5 text-gray-700 space-y-1 mb-6">
            {page.card.dayToDay.map((item) => <li key={item}>{item}</li>)}
          </ul>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-amber-50 border border-amber-300 rounded-lg p-5">
              <h3 className="font-bold text-amber-900 mb-2">Talk to a professional soon</h3>
              <ul className="list-disc pl-5 text-amber-900 space-y-1 text-sm">
                {page.card.talkSoon.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
            <div className="bg-red-50 border-2 border-red-300 rounded-lg p-5">
              <h3 className="font-bold text-red-900 mb-2">Get help now</h3>
              <ul className="list-disc pl-5 text-red-900 space-y-1 text-sm">
                {page.card.getHelpNow.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </div>
        </section>

        {/* Full article */}
        <article className="bg-white rounded-lg shadow-md p-8 mb-10">
          {page.article.map((section) => (
            <section key={section.heading} className="mb-8 last:mb-0">
              <h2 className="text-2xl font-bold text-gray-900 mb-3">{section.heading}</h2>
              {section.paragraphs.map((paragraph, i) => (
                <p key={i} className="text-gray-700 leading-relaxed mb-4 last:mb-0">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}

          {page.mythBox && (
            <aside className="bg-indigo-50 border-l-4 border-indigo-500 rounded-r-lg p-6 mt-10">
              <p className="text-sm font-semibold text-red-600 mb-1">MYTH</p>
              <p className="font-semibold text-gray-900 mb-3">{page.mythBox.myth}</p>
              <p className="text-sm font-semibold text-green-700 mb-1">FACT</p>
              <p className="text-gray-700">{page.mythBox.fact}</p>
            </aside>
          )}
        </article>

        {/* Crisis block */}
        <section className="bg-red-50 border-2 border-red-300 rounded-lg p-6 mb-10">
          <h2 className="font-bold text-red-900 mb-2">If you need help right now</h2>
          <p className="text-red-900">
            If you may act on thoughts of harming yourself or someone else, or you cannot
            stay safe, stay with someone you trust if you can and call your local emergency
            number or a local crisis helpline now. Asking for urgent help is a strong and
            sensible step.
          </p>
        </section>

        <Quiz page={page} />

        {related.length > 0 && (
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Related topics</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {related.map((rel) => (
                <button
                  key={rel.id}
                  onClick={() => onSectionClick(rel.id)}
                  className="text-left bg-white border border-gray-200 rounded-lg p-5 hover:shadow-md hover:border-teal-400 transition-all"
                >
                  <span className="text-2xl mr-3" aria-hidden="true">{rel.icon}</span>
                  <span className="font-bold text-gray-900">{rel.title}</span>
                  <p className="text-sm text-gray-600 mt-1">{rel.oneLine}</p>
                </button>
              ))}
            </div>
          </section>
        )}

        <footer className="bg-gray-100 rounded-lg p-6 text-sm text-gray-600 space-y-2">
          <p><strong>Sources:</strong> {page.sources}</p>
          <p>Last reviewed: December 2026.</p>
          <p>
            Educational content — not medical advice, and not a diagnosis. These signs do
            not diagnose anything by themselves; they mean it is time to talk to a
            professional.
          </p>
          {page.doctorReview && (
            <p className="font-semibold text-amber-800">
              Complex page: flagged for doctor review before publishing.
            </p>
          )}
        </footer>
      </main>
    </div>
  )
}
