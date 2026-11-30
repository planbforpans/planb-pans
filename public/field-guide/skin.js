// The Parent Field Guide: the chapter template for every article page.
// Each page loads /field-guide/skin.css, /learn/guide-data (window.PB_FG: the order,
// built from app/learn/guide.ts) and this file. It adds, without touching a word
// of the article: the slim site bar, "Chapter NN · Part NN", the chapter's drawing,
// the "In short" box, a table of contents (sticky on desktop), Next chapter and one
// quiet "Start tracking free". A page that is not listed in guide.ts still gets the
// template, without a number.
;(function () {
  var D = window.PB_FG || { parts: [], pages: {}, icons: {}, attrs: '' }
  var doc = document
  var root = doc.documentElement
  var body = doc.body
  if (!body || root.hasAttribute('data-fgx')) return
  root.setAttribute('data-fgx', '')
  root.classList.add('fgx')

  var path = location.pathname.replace(/\/+$/, '') || '/'
  var me = D.pages[path] || null
  var part = me ? D.parts[me.part] : null
  var pad = function (n) { return (n < 10 ? '0' : '') + n }
  var el = function (tag, cls, html) {
    var e = doc.createElement(tag)
    if (cls) e.className = cls
    if (html != null) e.innerHTML = html
    return e
  }
  var icon = function (name) {
    var inner = D.icons[name]
    return inner ? '<svg ' + D.attrs + '>' + inner + '</svg>' : ''
  }
  var TRACK = '/get-app'

  // 1. The bar.
  var bar = el('header', 'fgx-bar')
  bar.innerHTML =
    '<div class="fgx-bar-in">' +
    '<a class="fgx-logo" href="/"><b>Plan B <i>for PANS</i></b><span>Together we get out.</span></a>' +
    '<nav aria-label="Field Guide">' +
    (me && me.n ? '<span class="fgx-where">Chapter ' + pad(me.n) + ' of ' + D.total + '</span>' : '') +
    '<a href="/learn">The Field Guide</a>' +
    '</nav></div><span class="fgx-progress" aria-hidden="true"></span>'
  body.insertBefore(bar, body.firstChild)

  // 2. The chapter header.
  var hero = doc.querySelector('body > section.hero, body > header.hero, body > .hero') || doc.querySelector('section')
  if (!hero) return
  hero.classList.add('fgx-hero')
  var inner = hero.querySelector(':scope > .wrap') || hero
  var copy = el('div', 'fgx-hero-copy')
  while (inner.firstChild) copy.appendChild(inner.firstChild)
  var grid = el('div', 'fgx-hero-in')
  grid.appendChild(copy)
  if (inner === hero) hero.appendChild(grid)
  else { inner.appendChild(grid); inner.classList.add('fgx-hero-wrap') }
  hero.querySelectorAll('.sun').forEach(function (s) { s.remove() })

  var kicker = el('p', 'fgx-kicker')
  if (me && part) {
    kicker.innerHTML =
      (me.n ? '<span class="fgx-chip">Chapter ' + pad(me.n) + '</span>' : '<span class="fgx-chip">Field Guide</span>') +
      '<a href="/learn#' + part.id + '">Part ' + pad(me.part + 1) + ' · ' + part.short + '</a>'
  } else {
    kicker.innerHTML = '<span class="fgx-chip">Field Guide</span><a class="fgx-muted" href="/learn">All chapters</a>'
  }
  var eyebrow = copy.querySelector('.eyebrow')
  if (eyebrow) eyebrow.classList.add('fgx-replaced')
  copy.insertBefore(kicker, copy.firstChild)

  var side = el('div', 'fgx-hero-side')
  var art = icon((me && me.icon) || (part && part.icon) || 'book')
  side.innerHTML =
    (me && me.n ? '<p class="fgx-num" aria-hidden="true">' + pad(me.n) + '</p>' : '') +
    '<figure class="fgx-plate" aria-hidden="true"><div class="fgx-plate-art">' + art + '</div>' +
    '<figcaption><span>Fig. ' + (me && me.n ? pad(me.n) : '—') + '</span><span>' + (part ? part.short : 'Field Guide') + '</span></figcaption></figure>'
  grid.appendChild(side)

  // 3. In short: the page's own short version if it has one, else its description.
  var colEls = []
  var n = hero.nextElementSibling
  while (n) {
    var next = n.nextElementSibling
    if (n.tagName !== 'SCRIPT' && !(n.tagName === 'DIV' && /Follow Plan B/.test(n.textContent || '') && !n.querySelector('section'))) colEls.push(n)
    n = next
  }
  var short = doc.querySelector('.pb-short')
  if (short) {
    short.classList.add('fgx-short')
    var holder = short.closest('section')
    copy.appendChild(short)
    if (holder && !holder.textContent.trim()) holder.remove()
  } else {
    var meta = doc.querySelector('meta[name="description"]')
    var text = meta && meta.getAttribute('content')
    if (text) {
      var box = el('div', 'fgx-short')
      var p = el('p')
      p.textContent = text
      box.appendChild(p)
      copy.appendChild(box)
    }
  }

  // 4. Body: one column, contents beside it.
  var wrap = el('div', 'fgx-body')
  var toc = el('aside', 'fgx-toc')
  toc.setAttribute('aria-label', 'In this chapter')
  var col = el('div', 'fgx-col')
  wrap.appendChild(toc)
  wrap.appendChild(col)
  hero.after(wrap)
  colEls.forEach(function (e) { if (e.isConnected && e !== wrap) col.appendChild(e) })

  // Tables scroll on a phone instead of squeezing.
  col.querySelectorAll('table').forEach(function (t) {
    if (t.parentElement && t.parentElement.classList.contains('fgx-table')) return
    var w = el('div', 'fgx-table')
    t.before(w)
    w.appendChild(t)
  })

  // Callout labels: a first <h3> is the label; otherwise name the kind.
  col.querySelectorAll('.card').forEach(function (c) {
    var first = c.firstElementChild
    if (first && first.tagName === 'H3') return
    var t = (c.textContent || '').toLowerCase()
    var label
    if (c.matches('.flag, .warn, .caution')) label = /red flag|emergency|same day|same-day|911|urgent/.test(t) ? 'Red flag' : 'Watch for'
    else if (/ask (your|the|their) (doctor|pediatrician|practitioner)|ask for |bring (this|it) to|what to say/.test(t)) label = 'Ask your doctor'
    else if (/\btrack(ing|ed)?\b|\blog (it|every|the)\b/.test(t)) label = 'Track this'
    else if (c.matches('.good')) label = 'Worth knowing'
    else if (c.matches('.key')) label = 'Key point'
    if (label) c.setAttribute('data-fgx-label', label)
  })

  // Contents from the section heads.
  var heads = [].slice.call(col.querySelectorAll('h2')).filter(function (h) { return h.offsetParent !== null || h.getClientRects().length })
  var used = {}
  var items = heads.map(function (h, i) {
    if (!h.id) {
      var base = (h.textContent || 's').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48) || 's' + i
      var id = base
      var k = 2
      while (used[id] || doc.getElementById(id)) id = base + '-' + k++
      h.id = id
    }
    used[h.id] = 1
    var label = (h.textContent || '').replace(/\s+/g, ' ').trim()
    return '<li><a href="#' + h.id + '"><span>' + pad(i + 1) + '</span>' + label.replace(/</g, '&lt;') + '</a></li>'
  })
  if (items.length > 1) {
    toc.innerHTML = '<p>In this chapter</p><ol>' + items.join('') + '</ol>'
    var m = el('details', 'fgx-toc-m')
    m.innerHTML = '<summary>In this chapter · ' + items.length + ' sections</summary><ol>' + items.join('') + '</ol>'
    copy.appendChild(m)
    if ('IntersectionObserver' in window) {
      var links = toc.querySelectorAll('a')
      var spy = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return
          links.forEach(function (a) { if (a.getAttribute('href') === '#' + e.target.id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current') })
        })
      }, { rootMargin: '-15% 0px -75% 0px' })
      heads.forEach(function (h) { spy.observe(h) })
    }
  } else {
    toc.remove()
    wrap.style.gridTemplateColumns = 'minmax(0, 760px)'
  }

  // 5. Next chapter, then the one quiet line.
  var end = el('div', 'fgx-end')
  var nx = me && me.next
  var nextHtml = nx
    ? '<a class="fgx-next" href="' + nx.href + '"><small>Next chapter · ' + pad(nx.n) + (nx.part !== me.part ? ' · Part ' + pad(nx.part + 1) + ' · ' + D.parts[nx.part].short : '') + '</small><strong>' + nx.title + '</strong><span class="fgx-arrow" aria-hidden="true">&rarr;</span></a>'
    : part
      ? '<a class="fgx-next" href="/learn#' + part.id + '"><small>Back to Part ' + pad(me.part + 1) + '</small><strong>' + part.short + '</strong><span class="fgx-arrow" aria-hidden="true">&rarr;</span></a>'
      : '<a class="fgx-next" href="/learn"><small>The Parent Field Guide</small><strong>All chapters</strong><span class="fgx-arrow" aria-hidden="true">&rarr;</span></a>'
  end.innerHTML =
    '<div class="fgx-end-in">' + nextHtml +
    '<p class="fgx-quiet"><span>Behaviors are symptoms. <a href="' + TRACK + '">Start tracking free</a></span><a class="fgx-back" href="/learn">&larr; All chapters</a></p>' +
    '<p class="fgx-disc">Educational, not medical advice. Take what you learn to your child&rsquo;s own doctor.</p></div>'
  if (toc.isConnected === false) end.querySelector('.fgx-end-in').style.marginLeft = '0'
  wrap.after(end)

  // Reading progress in the bar.
  var prog = bar.querySelector('.fgx-progress')
  var tick = false
  var onScroll = function () {
    if (tick) return
    tick = true
    requestAnimationFrame(function () {
      var max = root.scrollHeight - innerHeight
      prog.style.setProperty('--fgx-p', max > 0 ? Math.min(1, scrollY / max).toFixed(4) : 0)
      tick = false
    })
  }
  addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})()
