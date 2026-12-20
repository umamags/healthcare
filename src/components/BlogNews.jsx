import { useEffect, useState } from 'react'
import OrganMarkdown from './OrganMarkdown'

// The PHP backend lives next to the built site, so the path follows the Vite base ('/healthcare/').
const API = `${import.meta.env.BASE_URL}backend/api`

async function getJson(url, signal) {
  const response = await fetch(url, { signal })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data.error || `Request failed (${response.status})`)
  return data
}

function formatDate(isoDate) {
  return new Date(`${isoDate}T00:00:00`).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

function StatusBadge({ status }) {
  const isDraft = status === 'draft'
  return (
    <span
      className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
        isDraft ? 'bg-amber-100 text-amber-800' : 'bg-green-100 text-green-800'
      }`}
    >
      {isDraft ? 'Draft' : 'Published'}
    </span>
  )
}

export default function BlogNews() {
  const [dates, setDates] = useState(null)
  const [datesToShow, setDatesToShow] = useState(10)
  const [listError, setListError] = useState(null)
  const [selected, setSelected] = useState(null) // { date, slug }
  const [detail, setDetail] = useState(null)
  const [detailError, setDetailError] = useState(null)
  const [detailLoading, setDetailLoading] = useState(false)

  // Load the config and the list of blog summaries
  useEffect(() => {
    const controller = new AbortController()
    Promise.all([
      getJson(`${API}/config.php`, controller.signal),
      getJson(`${API}/blogs.php`, controller.signal),
    ])
      .then(([config, list]) => {
        setDatesToShow(config.datesToShow)
        setDates(list.dates)
        const first = list.dates[0]
        if (first?.posts[0]) setSelected({ date: first.date, slug: first.posts[0].slug })
      })
      .catch((error) => {
        if (error.name !== 'AbortError') setListError(error.message)
      })
    return () => controller.abort()
  }, [])

  // Load the full post for the selected summary
  useEffect(() => {
    if (!selected) return
    const controller = new AbortController()
    setDetailLoading(true)
    setDetailError(null)
    const params = new URLSearchParams(selected)
    getJson(`${API}/blog.php?${params}`, controller.signal)
      .then((data) => setDetail(data.post))
      .catch((error) => {
        if (error.name !== 'AbortError') setDetailError(error.message)
      })
      .finally(() => {
        if (!controller.signal.aborted) setDetailLoading(false)
      })
    return () => controller.abort()
  }, [selected])

  if (listError) {
    return (
      <div role="alert" className="bg-red-50 border-2 border-red-200 rounded-lg p-6 text-red-900">
        <p className="font-bold mb-1">AI news is not available right now.</p>
        <p className="text-sm">{listError}</p>
      </div>
    )
  }

  if (!dates) {
    return <p className="text-gray-500">Loading AI news…</p>
  }

  if (dates.length === 0) {
    return <p className="text-gray-500">No AI news posts yet.</p>
  }

  const isSelected = (date, slug) => selected?.date === date && selected?.slug === slug

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">AI news in Healthcare</h2>
      <p className="text-gray-600 mb-6">
        Summaries from the latest {datesToShow} dates. Select a summary to read it.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        {/* Column 1: dates, each with its summaries */}
        <div className="md:col-span-2 space-y-6 md:max-h-[75vh] md:overflow-y-auto md:pr-2">
          {dates.map((group) => (
            <section key={group.date}>
              <h3 className="text-sm font-bold uppercase tracking-wide text-blue-700 mb-3 sticky top-0 bg-gradient-to-b from-blue-50 to-blue-50/0 py-1">
                {formatDate(group.date)}
              </h3>
              <div className="space-y-2">
                {group.posts.map((post) => (
                  <button
                    key={post.slug}
                    onClick={() => setSelected({ date: group.date, slug: post.slug })}
                    aria-current={isSelected(group.date, post.slug) ? 'true' : undefined}
                    className={`w-full text-left p-4 rounded-lg border transition-all ${
                      isSelected(group.date, post.slug)
                        ? 'bg-blue-50 border-blue-500 shadow-md'
                        : 'bg-white border-gray-200 hover:border-blue-300 hover:shadow'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <StatusBadge status={post.status} />
                      {post.category && (
                        <span className="text-xs text-gray-500">{post.category.replace(/_/g, ' ')}</span>
                      )}
                    </div>
                    <h4 className="font-bold text-gray-900 leading-snug">{post.title}</h4>
                    {post.dek && <p className="text-sm text-gray-600 mt-1">{post.dek}</p>}
                  </button>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Column 2: detail of the selected summary */}
        <div className="md:col-span-3">
          <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6 md:sticky md:top-4 md:max-h-[75vh] md:overflow-y-auto">
            {detailLoading && <p className="text-gray-500">Loading…</p>}
            {detailError && (
              <p role="alert" className="text-red-700">
                This post could not be loaded: {detailError}
              </p>
            )}
            {!detailLoading && !detailError && detail && (
              <article>
                <div className="flex flex-wrap items-center gap-2 text-sm text-gray-500 mb-3">
                  <StatusBadge status={detail.status} />
                  {detail.category && <span>{detail.category.replace(/_/g, ' ')}</span>}
                  {detail.publicationDate && <span>· Published {formatDate(detail.publicationDate)}</span>}
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-3">{detail.title}</h2>
                {detail.dek && <p className="text-lg italic text-gray-600 mb-4">{detail.dek}</p>}
                {detail.evidenceLevel && (
                  <p className="text-sm text-gray-600 mb-4">
                    <span className="font-semibold">Evidence level:</span> {detail.evidenceLevel}
                  </p>
                )}
                <OrganMarkdown source={detail.body} />
                {detail.sourceUrls.length > 0 && (
                  <div className="mt-6 pt-4 border-t border-gray-200">
                    <h3 className="font-bold text-gray-900 mb-2">Sources</h3>
                    <ul className="list-disc pl-6 space-y-1 text-sm">
                      {detail.sourceUrls.map((url) => (
                        <li key={url}>
                          <a href={url} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline break-all">
                            {url}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
