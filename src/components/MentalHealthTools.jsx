import { useState } from 'react'
import { mythFacts, conversationStarters } from '../data/mentalHealth'

const CHECKS = [
  {
    id: 'duration',
    label: 'Duration',
    question: 'Has it lasted, without really lifting?',
    options: [
      { label: 'A day or two, and it passes', level: 0 },
      { label: 'Most days for a couple of weeks', level: 1 },
      { label: 'Weeks or months, with little break', level: 2 },
    ],
  },
  {
    id: 'intensity',
    label: 'Intensity',
    question: 'How strong is it compared with what is happening?',
    options: [
      { label: 'Strong, but it fits the situation', level: 0 },
      { label: 'Stronger than the situation, hard to switch off', level: 1 },
      { label: 'Overwhelming or out of control', level: 2 },
    ],
  },
  {
    id: 'impact',
    label: 'Impact',
    question: 'Is it affecting sleep, work, study, relationships or self-care?',
    options: [
      { label: 'Not really', level: 0 },
      { label: 'Some days are harder because of it', level: 1 },
      { label: 'Daily life is regularly disrupted', level: 2 },
    ],
  },
  {
    id: 'danger',
    label: 'Danger',
    question: 'Are there thoughts of harming yourself or someone else, or trouble staying safe?',
    options: [
      { label: 'No', level: 0 },
      { label: 'Passing thoughts, but I can stay safe', level: 1 },
      { label: 'Yes — staying safe feels hard right now', level: 3 },
    ],
  },
]

function checkerResult(answers) {
  const danger = answers.danger ?? 0
  const total = Object.values(answers).reduce((sum, v) => sum + v, 0)
  if (danger >= 3) {
    return {
      tone: 'bg-red-50 border-red-300 text-red-900',
      title: 'Get help now',
      body: 'If you may act on thoughts of harming yourself or someone else, or you cannot stay safe, stay with someone you trust if you can and call your local emergency number or a local crisis helpline now. You do not have to face this hour alone.',
    }
  }
  if (danger >= 1 || total >= 5) {
    return {
      tone: 'bg-amber-50 border-amber-300 text-amber-900',
      title: 'Talk to a professional soon',
      body: 'Your answers suggest this is lasting, strong, or affecting daily life. That is exactly when talking to a primary care doctor or another professional helps most — you do not need to wait until it becomes a crisis.',
    }
  }
  if (total >= 2) {
    return {
      tone: 'bg-blue-50 border-blue-300 text-blue-900',
      title: 'Keep an eye on it, and look after the basics',
      body: 'This may be a normal response to a hard period. Sleep, movement, routine and connection help. If it lasts, grows stronger, or starts affecting daily life, treat that as your signal to talk to a professional.',
    }
  }
  return {
    tone: 'bg-green-50 border-green-300 text-green-900',
    title: 'This sounds like a normal, passing response',
    body: 'Difficult feelings are part of being human. Keep looking after sleep, movement, routine and connection — and remember the four checks if things change.',
  }
}

export function FourChecksChecker() {
  const [answers, setAnswers] = useState({})
  const answered = Object.keys(answers).length
  const result = answered === CHECKS.length ? checkerResult(answers) : null

  return (
    <section className="bg-white rounded-lg shadow-md p-8 mb-10 border border-teal-200">
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        Normal, or time to get help?
      </h2>
      <p className="text-gray-600 mb-6">
        Four checks used across this section: <strong>duration · intensity · impact · danger</strong>.
        Answer for yourself, or for someone you are worried about.
      </p>
      <div className="space-y-6">
        {CHECKS.map((check) => (
          <div key={check.id}>
            <p className="font-semibold text-gray-900 mb-2">
              {check.label} — <span className="font-normal text-gray-600">{check.question}</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {check.options.map((option) => {
                const selected = answers[check.id] === option.level
                return (
                  <button
                    key={option.label}
                    onClick={() => setAnswers((a) => ({ ...a, [check.id]: option.level }))}
                    className={`px-4 py-2 rounded-full border text-sm transition-colors ${
                      selected
                        ? 'bg-teal-600 border-teal-600 text-white font-semibold'
                        : 'bg-white border-gray-300 text-gray-700 hover:border-teal-400'
                    }`}
                  >
                    {option.label}
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>
      {result && (
        <div className={`mt-8 rounded-lg border-2 p-6 ${result.tone}`} role="status">
          <h3 className="font-bold text-lg mb-2">{result.title}</h3>
          <p>{result.body}</p>
        </div>
      )}
      <p className="text-xs text-gray-500 mt-6">
        This is a self-reflection guide, not a diagnosis. It cannot tell you what condition
        anyone has — only a professional who talks with you can assess that.
      </p>
    </section>
  )
}

export function MythFactCards() {
  const [revealed, setRevealed] = useState({})
  return (
    <section className="mb-10">
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Myth vs fact</h2>
      <p className="text-gray-600 mb-6">Tap a card to see the fact behind a common myth.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {mythFacts.map((item, i) => (
          <button
            key={item.myth}
            onClick={() => setRevealed((r) => ({ ...r, [i]: !r[i] }))}
            className="text-left bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
            aria-expanded={Boolean(revealed[i])}
          >
            <p className="text-sm font-semibold text-red-600 mb-1">MYTH</p>
            <p className="font-semibold text-gray-900">{item.myth}</p>
            {revealed[i] ? (
              <>
                <p className="text-sm font-semibold text-green-700 mt-4 mb-1">FACT</p>
                <p className="text-gray-700">{item.fact}</p>
              </>
            ) : (
              <p className="text-sm text-teal-700 mt-4">Tap to reveal the fact →</p>
            )}
          </button>
        ))}
      </div>
    </section>
  )
}

export function ConversationStarter() {
  const audiences = Object.keys(conversationStarters)
  const [audience, setAudience] = useState(audiences[0])
  return (
    <section className="bg-white rounded-lg shadow-md p-8 mb-10 border border-indigo-200">
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Starting the conversation</h2>
      <p className="text-gray-600 mb-6">
        Plain-language prompts for telling someone what is going on. Pick who you are
        talking to, and borrow any line that fits.
      </p>
      <div className="flex flex-wrap gap-2 mb-6">
        {audiences.map((name) => (
          <button
            key={name}
            onClick={() => setAudience(name)}
            className={`px-4 py-2 rounded-full border text-sm capitalize transition-colors ${
              audience === name
                ? 'bg-indigo-600 border-indigo-600 text-white font-semibold'
                : 'bg-white border-gray-300 text-gray-700 hover:border-indigo-400'
            }`}
          >
            {name}
          </button>
        ))}
      </div>
      <ul className="space-y-3">
        {conversationStarters[audience].map((line) => (
          <li key={line} className="bg-indigo-50 border-l-4 border-indigo-400 rounded-r-lg px-4 py-3 text-gray-800">
            “{line}”
          </li>
        ))}
      </ul>
    </section>
  )
}
