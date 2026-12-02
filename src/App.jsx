import { useEffect, useMemo, useRef, useState } from 'react'

const DATA_URL = 'https://raw.githubusercontent.com/DiegoCC14/AppMendozaSolYVino/main/Backend/data.json'
const PAGE_SIZE = 12
const IMAGE_RETRY_DELAYS = [1000, 2000, 4000]
const TITLE_PREFIXES = ['Desarrollo Económico', 'Cultura', 'Deportes', 'Turismo', 'Diversidad', 'Gobierno', 'Destacada']
const CATEGORY_ORDER = ['Turismo', 'Cultura', 'Deportes', 'Actualidad']

function repairEncoding(value = '') {
  return value
    .replaceAll('√©', 'é')
    .replaceAll('√≠', 'í')
    .replaceAll('√∫', 'ú')
    .replaceAll('√°', 'á')
    .replaceAll('√±', 'ñ')
    .replaceAll('√≥', 'ó')
    .replaceAll('‚Äú', '“')
    .replaceAll('‚Äù', '”')
    .replaceAll('‚Äô', '’')
    .replaceAll('‚Äì', '–')
}

function getCategory(title, content) {
  const text = `${title} ${content}`.toLocaleLowerCase('es')
  if (/\b(turismo|turístico|tour|visita guiada|sendero|piedemonte|bodega)\b/.test(text)) return 'Turismo'
  if (/\b(cultura|cultural|muestra|teatro|novela|biblioteca|concierto|artes visuales|artista)\b/.test(text)) return 'Cultura'
  if (/\b(deporte|deportivo|fútbol|hockey|running|maratón|entrenamiento)\b/.test(text)) return 'Deportes'
  return 'Actualidad'
}

function getPublisher(link) {
  const url = (link || '').toLocaleLowerCase('es')
  if (url.includes('ciudaddemendoza')) return 'Ciudad de Mendoza'
  if (url.includes('guaymallen')) return 'Guaymallén'
  if (url.includes('godoycruz')) return 'Godoy Cruz'
  return 'Mendoza'
}

function formatDate(value) {
  if (!value) return 'Actualidad'
  const date = new Date(`${value}T12:00:00`)
  if (Number.isNaN(date.getTime())) return value
  return new Intl.DateTimeFormat('es-AR', { day: 'numeric', month: 'short' }).format(date).replace('.', '')
}

function formatActivityDate(value) {
  if (typeof value !== 'string' || !value) return formatDate(value)
  const dates = value.split('/')
  return dates.map(formatDate).join(' – ')
}

function formatFullDate(value) {
  if (!value) return 'sin fecha'
  const date = new Date(`${value}T12:00:00`)
  if (Number.isNaN(date.getTime())) return value
  return new Intl.DateTimeFormat('es-AR', { day: 'numeric', month: 'short', year: 'numeric' }).format(date).replace('.', '')
}

function normalizeArticle(item, index) {
  const rawTitle = repairEncoding(typeof item.titulo === 'string' ? item.titulo.trim() : '')
  const withoutDate = rawTitle.replace(/\s+(?:enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre)\s+\d{1,2},\s+\d{4}\s*$/i, '')
  const titlePattern = new RegExp(`^(?:${TITLE_PREFIXES.join('|')})\\s+`, 'i')
  const fullTitle = withoutDate.replace(titlePattern, '').trim() || 'Noticia de Mendoza'
  const title = fullTitle.length > 105 ? `${fullTitle.slice(0, 102).trimEnd()}…` : fullTitle
  const content = repairEncoding(typeof item.contenido === 'string' ? item.contenido.trim() : '')
  const summary = repairEncoding(typeof item.resumen === 'string' ? item.resumen.trim() : '')
  const description = summary.replace(/\s+/g, ' ') || 'Conocé más sobre esta noticia de Mendoza.'
  const publisher = getPublisher(item.link)

  return {
    id: item.link || `${index}-${title}`,
    link: item.link || '',
    image: item.imagen || '',
    imageAlt: title,
    date: formatActivityDate(item.fecha_actividad || item.fecha_creacion),
    fullDate: formatFullDate(item.fecha_creacion),
    publisher,
    category: getCategory(title, content),
    title,
    description,
    searchableText: `${title} ${summary} ${content} ${item.fecha_creacion || ''} ${publisher}`.toLocaleLowerCase('es'),
  }
}

function SearchIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></svg>
}

function ArrowIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
}

function SocialLinks({ footer = false }) {
  return (
    <div className={`social-links${footer ? ' social-links--footer' : ''}`}>
      <a aria-label="LinkedIn" className="social-link social-link--linkedin" href="https://www.linkedin.com/in/diego-cazon-condori-344413206/" target="_blank" rel="noreferrer">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM8.3 18.2H5.6V9.8h2.7v8.4ZM7 8.7a1.6 1.6 0 1 1 0-3.2 1.6 1.6 0 0 1 0 3.2Zm11.4 9.5h-2.7v-4.1c0-1-.4-1.7-1.3-1.7-.7 0-1.1.5-1.3 1-.1.2-.1.5-.1.7v4.1h-2.7V9.8H13V11c.4-.6 1.1-1.4 2.5-1.4 1.8 0 3 1.2 3 3.7v4.9Z" /></svg>
      </a>
      <a aria-label="Enviar correo" className="social-link social-link--email" href="mailto:diego.xmen123@gmail.com">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M24 5.46v13.91c0 .9-.73 1.63-1.64 1.63h-3.82v-9.27L12 16.64l-6.55-4.91v9.27H1.64A1.64 1.64 0 0 1 0 19.36V5.46c0-2.02 2.31-3.18 3.93-1.96l1.53 1.14L12 9.55l6.54-4.91 1.53-1.14c1.62-1.22 3.93-.07 3.93 1.96Z" /></svg>
      </a>
      <a aria-label="GitHub" className="social-link social-link--github" href="https://github.com/DiegoCC14" target="_blank" rel="noreferrer">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8a9.2 9.2 0 0 0-2.9 17.9c.5.1.6-.2.6-.4v-1.6c-2.5.5-3.1-1.1-3.1-1.1-.4-1-.9-1.3-.9-1.3-.8-.5.1-.5.1-.5.9.1 1.4.9 1.4.9.8 1.4 2.1 1 2.6.8.1-.6.3-1 .6-1.2-2-.2-4.1-1-4.1-4.5 0-1 .4-1.8 1-2.4-.1-.2-.4-1.2.1-2.4 0 0 .8-.2 2.5 1a8.7 8.7 0 0 1 4.6 0c1.7-1.2 2.5-1 2.5-1 .5 1.2.2 2.2.1 2.4.6.6 1 1.4 1 2.4 0 3.5-2.1 4.3-4.1 4.5.3.3.6.8.6 1.6v2.4c0 .2.2.5.6.4A9.2 9.2 0 0 0 12 2.8Z" /></svg>
      </a>
    </div>
  )
}

function Activity({ article }) {
  const [imageFailed, setImageFailed] = useState(false)
  const [imageVisible, setImageVisible] = useState(false)
  const [imageRetrying, setImageRetrying] = useState(false)
  const [imageRetryCount, setImageRetryCount] = useState(0)
  const imageWrapRef = useRef(null)
  const imageRetryTimerRef = useRef(null)

  useEffect(() => () => {
    if (imageRetryTimerRef.current) window.clearTimeout(imageRetryTimerRef.current)
  }, [])

  useEffect(() => {
    if (!article.image || imageVisible) return

    const imageWrap = imageWrapRef.current
    if (!imageWrap) return

    if (!('IntersectionObserver' in window)) {
      setImageVisible(true)
      return
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setImageVisible(true)
        observer.disconnect()
      }
    }, { rootMargin: '250px 0px' })

    observer.observe(imageWrap)
    return () => observer.disconnect()
  }, [article.image, imageVisible])

  function retryImage() {
    if (imageRetryCount >= IMAGE_RETRY_DELAYS.length) {
      setImageFailed(true)
      return
    }

    setImageRetrying(true)
    imageRetryTimerRef.current = window.setTimeout(() => {
      setImageRetryCount((count) => count + 1)
      setImageRetrying(false)
      imageRetryTimerRef.current = null
    }, IMAGE_RETRY_DELAYS[imageRetryCount])
  }

  const imageContent = article.image && imageVisible && !imageFailed && !imageRetrying ? <img key={`${article.id}-${imageRetryCount}`} className="activity-image" src={article.image} alt={article.imageAlt} loading="lazy" decoding="async" onError={retryImage} /> : (
    <div className="activity-image-placeholder" aria-label={imageFailed || !article.image ? 'Imagen no disponible' : imageRetrying ? 'Reintentando cargar imagen' : 'Imagen pendiente de carga'}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="8.5" cy="9" r="1.5" /><path d="m21 15-5-5L5 20" /></svg>
      <span>{imageFailed || !article.image ? 'Imagen no disponible' : imageRetrying ? `Reintentando imagen (${imageRetryCount + 1}/${IMAGE_RETRY_DELAYS.length})…` : 'Cargando imagen…'}</span>
    </div>
  )

  return (
    <article className="activity">
      <div className="activity-image-wrap" ref={imageWrapRef}>
        {article.link ? <a className="activity-image-link" href={article.link} target="_blank" rel="noreferrer" aria-label={`Abrir nota: ${article.title}`}>{imageContent}</a> : imageContent}
      </div>
      <div className="activity-content">
        <div className="activity-meta"><span>Actividad: {article.date}</span><span>{article.publisher}</span></div>
        <h2>{article.title}</h2>
        <p className="activity-description">{article.description}</p>
        <div className="activity-action"><a href={article.link || '#inicio'} target={article.link ? '_blank' : undefined} rel={article.link ? 'noreferrer' : undefined}>Ver nota completa <ArrowIcon /></a></div>
      </div>
    </article>
  )
}

function App() {
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [activeFilter, setActiveFilter] = useState('all')
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)

  useEffect(() => {
    const controller = new AbortController()

    async function loadArticles() {
      setLoading(true)
      setLoadError('')
      try {
        const response = await fetch(DATA_URL, { signal: controller.signal })
        if (!response.ok) throw new Error(`La fuente respondió con estado ${response.status}.`)
        const data = await response.json()
        if (!Array.isArray(data)) throw new Error('El formato de datos recibido no es una lista.')
        const sortedData = data
          .map((item, index) => ({ item, index, timestamp: Date.parse(item.fecha_creacion || '') }))
          .sort((a, b) => {
            const aHasDate = Number.isFinite(a.timestamp)
            const bHasDate = Number.isFinite(b.timestamp)
            if (aHasDate && bHasDate) return b.timestamp - a.timestamp || a.index - b.index
            if (aHasDate) return -1
            if (bHasDate) return 1
            return a.index - b.index
          })
          .map(({ item }, index) => normalizeArticle(item, index))
        setArticles(sortedData)
      } catch (error) {
        if (error.name === 'AbortError') return
        setLoadError('No pudimos cargar las noticias en este momento. Revisá tu conexión e intentá de nuevo.')
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    loadArticles()
    return () => controller.abort()
  }, [])

  const filters = useMemo(() => [
    { label: 'Todas', value: 'all' },
    ...CATEGORY_ORDER.filter((category) => articles.some((article) => article.category === category)).map((category) => ({ label: category, value: category })),
  ], [articles])

  const filteredArticles = useMemo(() => articles.filter((article) => {
    const matchesFilter = activeFilter === 'all' || article.category === activeFilter
    return matchesFilter && article.searchableText.includes(query.trim().toLocaleLowerCase('es'))
  }), [activeFilter, articles, query])

  const pageCount = Math.max(1, Math.ceil(filteredArticles.length / PAGE_SIZE))
  const visibleArticles = filteredArticles.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
  const pageNumbers = pageCount <= 5
    ? Array.from({ length: pageCount }, (_, index) => index + 1)
    : [...new Set([1, page - 1, page, page + 1, pageCount].filter((number) => number >= 1 && number <= pageCount))]

  function selectFilter(filter) {
    setActiveFilter(filter)
    setPage(1)
  }

  function updateQuery(value) {
    setQuery(value)
    setPage(1)
  }

  function goToPage(nextPage) {
    const targetPage = Math.min(Math.max(nextPage, 1), pageCount)
    if (targetPage === page) return

    setPage(targetPage)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="app-shell">
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Mendoza Sol y Vino, inicio">
          <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCEyHEmsX7587QTAjolYPPb5L0umF9Qt1GD5VMXJc_dKw4LUvaL-McnUZ5rAvGGmpTppcMwmwrq645qi2mgCZzWuS0l64VNV-he_T3j635tpxT_FzEhJR9CxygrlMM5DL3225LfjxNagwGyLAzZlX3ysVR3MwFLTWWnv9etW4T2y22sjFx06BWJtQcfInxH2UiEfQT4MNwh0iQTwqNi1yPH_Kwh7ItQ28jYaZAM3IM" alt="" />
          <span className="brand-copy"><span className="brand-name">Mendoza</span><span className="brand-tagline">Sol y Vino</span></span>
        </a>
        <div className="header-actions">
          <SocialLinks />
          <button className={`search-toggle${searchOpen ? ' is-open' : ''}`} type="button" aria-label={searchOpen ? 'Cerrar búsqueda' : 'Buscar'} aria-expanded={searchOpen} onClick={() => setSearchOpen((open) => !open)}><SearchIcon /></button>
        </div>
        {searchOpen && <label className="search-field"><span className="sr-only">Buscar noticias</span><SearchIcon /><input autoFocus value={query} onChange={(event) => updateQuery(event.target.value)} placeholder="Buscar noticias..." /></label>}
      </header>

      <main id="inicio">
        <section className="intro">
          <h1>¿Qué vas a hacer hoy en Mendoza?</h1>
          <p>Planes gratis, salidas y data clave en toda la provincia.<br />Descubrí qué pinta hoy sin gastar un peso.</p>
          <div className="updated"><span className="updated-dot" /><span>{loading ? 'Actualizando…' : `Actualizado: ${articles[0]?.fullDate || 'sin fecha'}`}</span></div>
        </section>

        <section className="filter-section" aria-label="Filtrar noticias">
          <div className="filter-rail" role="group" aria-label="Categorías">
            {filters.map((filter) => <button key={filter.value} className={`filter-chip${activeFilter === filter.value ? ' active' : ''}`} type="button" aria-pressed={activeFilter === filter.value} onClick={() => selectFilter(filter.value)}>{filter.label}</button>)}
          </div>
        </section>

        <div className="section-rule" />

        <section className="activity-list" aria-label="Noticias de Mendoza" aria-live="polite">
          {loading ? <div className="loading-state" role="status">Cargando noticias…</div> : loadError ? (
            <div className="empty-state" role="alert"><span className="empty-mark">!</span><h2>No se pudieron cargar las noticias</h2><p>{loadError}</p><button type="button" onClick={() => window.location.reload()}>Volver a intentar</button></div>
          ) : visibleArticles.length > 0 ? visibleArticles.map((article) => <Activity article={article} key={article.id} />) : (
            <div className="empty-state"><span className="empty-mark">✳</span><h2>No encontramos noticias</h2><p>Probá con otra búsqueda o explorá todas las categorías.</p><button type="button" onClick={() => { selectFilter('all'); updateQuery('') }}>Ver todas las noticias</button></div>
          )}
        </section>

        {!loading && !loadError && pageCount > 1 && <nav className="pagination" aria-label="Paginación de noticias">
          <button type="button" aria-label="Página anterior" disabled={page === 1} onClick={() => goToPage(page - 1)}><span className="chevron chevron-left" /><span className="pagination-label">Anterior</span></button>
          <div className="page-numbers">{pageNumbers.map((number, index) => <span className="page-number-slot" key={number}>{index > 0 && number - pageNumbers[index - 1] > 1 && <span className="page-ellipsis">…</span>}<button type="button" className={page === number ? 'current' : ''} aria-current={page === number ? 'page' : undefined} onClick={() => goToPage(number)}>{number}</button></span>)}</div>
          <button type="button" aria-label="Página siguiente" disabled={page === pageCount} onClick={() => goToPage(page + 1)}><span className="pagination-label">Siguiente</span><span className="chevron chevron-right" /></button>
        </nav>}
      </main>

      <footer className="site-footer">
        <SocialLinks footer />
        <div className="footer-meta"><span className="footer-title">Mendoza · Sol y Vino</span><span>© {new Date().getFullYear()}</span></div>
      </footer>
    </div>
  )
}

export default App
