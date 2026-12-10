// The Parent Field Guide: the chapter template for every article page.
// Each page loads /field-guide/skin.css, /learn/guide-data (window.PB_FG: the order,
// built from app/learn/guide.ts) and this file.
//
// 2026-11-30 (Rachel: "helpful but very dense and overwhelming"): a chapter opens
// with the short view only: "In short" (one sentence), "3 things to know" and
// "What to do next". Everything else stays in the page, under "Read the full
// chapter", which opens in place (links into it open it too). The short view is
// hand-written for the Start-here chapters (app/learn/summaries.ts); for the rest
// it is lifted word for word from the chapter: the first sentence of its first
// three sections. Nothing in the article text is changed.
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
  var esc = function (t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;') }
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
  var sentences = function (t) {
    t = (t || '').replace(/\s+/g, ' ').trim()
    return t.split(/(?<=[.!?][”"’)]?)\s+(?=[A-Z“"(])/).map(function (x) { return x.trim() }).filter(Boolean)
  }
  var VAGUE = /\b(this (page|map|split|entry|is parent education)|here[’']s|below|above|read (it|this)|bring it to your team|not medical advice|start at the top|tap to)\b/i
  // Never lift a "stop it" line out of context without the doctor in it.
  var UNSAFE = function (x) { return /\b(stop|quit|discontinue)\b/i.test(x) && !/doctor|clinician|practitioner|pediatrician/i.test(x) }
  var sentence = function (t, max) {
    t = (t || '').replace(/\s+/g, ' ').trim()
    var m = t.match(/^(.{20,}?[.!?])(?=\s+[A-Z“"(]|$)/)
    var s = m ? m[1] : t
    if (s.length > (max || 240)) return ''
    return s
  }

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
  var orig = el('div', 'fgx-intro')
  while (inner.firstChild) orig.appendChild(inner.firstChild)
  var copy = el('div', 'fgx-hero-copy')
  var grid = el('div', 'fgx-hero-in')
  grid.appendChild(copy)
  if (inner === hero) hero.appendChild(grid)
  else { inner.appendChild(grid); inner.classList.add('fgx-hero-wrap') }
  orig.querySelectorAll('.sun').forEach(function (s) { s.remove() })

  var kicker = el('p', 'fgx-kicker')
  kicker.innerHTML = me && part
    ? (me.n ? '<span class="fgx-chip">Chapter ' + pad(me.n) + '</span>' : '<span class="fgx-chip">Field Guide</span>') +
      '<a href="/learn#' + part.id + '">Part ' + pad(me.part + 1) + ' · ' + part.short + '</a>' +
      (me.min ? '<span class="fgx-muted">' + me.min + ' min read</span>' : '')
    : '<span class="fgx-chip">Field Guide</span><a class="fgx-muted" href="/learn">All chapters</a>'
  copy.appendChild(kicker)
  var h1 = orig.querySelector('h1')
  if (h1) copy.appendChild(h1)
  var byline = orig.querySelector('.byline')
  if (byline) copy.appendChild(byline)
  var eyebrow = orig.querySelector('.eyebrow')
  if (eyebrow) eyebrow.classList.add('fgx-replaced')

  var side = el('div', 'fgx-hero-side')
  side.innerHTML =
    (me && me.n ? '<p class="fgx-num" aria-hidden="true">' + pad(me.n) + '</p>' : '') +
    '<figure class="fgx-plate" aria-hidden="true"><div class="fgx-plate-art">' + icon((me && me.icon) || (part && part.icon) || 'book') + '</div>' +
    '<figcaption><span>Fig. ' + (me && me.n ? pad(me.n) : '—') + '</span><span>' + (part ? part.short : 'Field Guide') + '</span></figcaption></figure>'
  grid.appendChild(side)

  // 3. Everything after the header goes into the full chapter, in its own order.
  var colEls = [orig]
  var n = hero.nextElementSibling
  while (n) {
    var nx0 = n.nextElementSibling
    if (n.tagName !== 'SCRIPT' && n !== bar && !(n.tagName === 'DIV' && /Follow Plan B/.test(n.textContent || '') && !n.querySelector('section'))) colEls.push(n)
    n = nx0
  }
  var full = el('details', 'fgx-full')
  full.id = 'full-chapter'
  var wrap = el('div', 'fgx-body')
  var toc = el('aside', 'fgx-toc')
  toc.setAttribute('aria-label', 'In this chapter')
  var col = el('div', 'fgx-col')
  wrap.appendChild(toc)
  wrap.appendChild(col)
  var summary = el('summary', 'fgx-full-sum')
  full.appendChild(summary)
  full.appendChild(wrap)
  hero.after(full)
  colEls.forEach(function (e) { if (e.isConnected || e === orig) col.appendChild(e) })
  var short = col.querySelector('.pb-short')
  if (short) short.classList.add('fgx-pbshort')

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

  // Section heads (visible ones), with ids for the contents.
  var hidden = function (e) { return !!e.closest('.cta, .pb-whytrack, [hidden]') || getComputedStyle(e).display === 'none' }
  var heads = [].slice.call(col.querySelectorAll('h2')).filter(function (h) { return !hidden(h) })
  var used = {}
  heads.forEach(function (h, i) {
    if (!h.id) {
      var base = (h.textContent || 's').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80) || 's' + i
      var id = base
      var k = 2
      while (used[id] || doc.getElementById(id)) id = base + '-' + k++
      h.id = id
    }
    used[h.id] = 1
  })

  // 4. The short view: In short, 3 things to know, What to do next.
  var sum = me && me.sum
  // A chapter's own "Bottom line" is its plainest summary: its first sentence is
  // the In short, the next ones are the things to know.
  var bottomH = heads.filter(function (h) { return /bottom line|the short version|in short|summary/i.test(h.textContent || '') }).pop()
  var bottom = []
  if (bottomH) {
    var bsec = bottomH.closest('section') || bottomH.parentElement
    bsec.querySelectorAll('p').forEach(function (p) {
      if (p.closest('.card, .src, .cta') || !(bottomH.compareDocumentPosition(p) & 4)) return
      sentences(p.textContent).forEach(function (x) {
        x = x.replace(/^(But|So|And|Yet)\s+(\S)/, function (_, c, l) { return l.toUpperCase() })
        if (x.length >= 30 && x.length <= 260 && !VAGUE.test(x) && !UNSAFE(x)) bottom.push(x)
      })
    })
  }
  var shortText = sum && sum.short
  if (!shortText && bottom.length) shortText = bottom.shift()
  if (!shortText && short) shortText = sentence((short.querySelector('p:not(.k)') || short).textContent, 320)
  if (!shortText) {
    var meta = doc.querySelector('meta[name="description"]')
    shortText = sentence(meta && meta.getAttribute('content'), 320) || (meta && meta.getAttribute('content'))
  }
  if (!shortText) {
    var lead0 = col.querySelector('.lead')
    shortText = lead0 && sentence(lead0.textContent, 320)
  }

  var know = sum ? sum.know.map(function (t) { return { text: t } }) : []
  if (!sum) bottom.slice(0, 3).forEach(function (x) { know.push({ text: x }) })
  if (know.length < 3) {
    for (var i = 0; i < heads.length && know.length < 3; i++) {
      var h = heads[i]
      var sec = h.closest('section') || h.parentElement
      var ps = [].slice.call(sec.querySelectorAll('p, li')).filter(function (p) {
        return !p.closest('.src, .cta, table, .fgx-table') && !p.classList.contains('src') && !p.classList.contains('eyebrow') && (h.compareDocumentPosition(p) & 4) && (p.textContent || '').trim().length > 40
      })
      for (var j = 0; j < ps.length; j++) {
        var s = sentence(ps[j].textContent, 230)
        if (s && !VAGUE.test(s) && !UNSAFE(s) && !/^(read|see)\b/i.test(s) && !know.some(function (k) { return k.text === s })) { know.push({ text: s, href: '#' + h.id, from: (h.textContent || '').replace(/\s+/g, ' ').trim() }); break }
      }
    }
  }

  var next = sum ? sum.next : null
  if (!next) {
    next = []
    var testH = heads.filter(function (h) { return /test|lab|diagnos|workup|ask/i.test(h.textContent || '') })[0]
    var askCard = col.querySelector('.card[data-fgx-label="Ask your doctor"]')
    if (testH) next.push({ kind: 'ask', text: 'Bring “' + (testH.textContent || '').replace(/\s+/g, ' ').trim() + '” to your child’s doctor, as questions.', href: '#' + testH.id, cta: 'Read that section' })
    else if (askCard) {
      askCard.id = askCard.id || 'ask-your-doctor'
      var askText = sentence(askCard.textContent, 220)
      next.push({ kind: 'ask', text: askText || 'Take the questions in this chapter to your child’s doctor.', href: '#' + askCard.id, cta: 'See what to ask' })
    }
    else next.push({ kind: 'ask', text: 'Take what you learn here to your child’s doctor, as questions.' })
    next.push({ kind: 'track', text: 'Track what you see each night, so the pattern shows: what makes it worse, and what helps.', href: TRACK, cta: 'Start tracking free' })
  }

  var sv = el('div', 'fgx-sv')
  var html = ''
  if (shortText) html += '<div class="fgx-short"><p>' + esc(shortText) + '</p></div>'
  if (know.length) {
    html += '<div class="fgx-know"><p class="fgx-h">' + (know.length === 3 ? '3 things to know' : 'Things to know') + '</p><ol>' +
      know.map(function (k, i) {
        return '<li><span class="fgx-kn">' + (i + 1) + '</span><span>' + esc(k.text) + (k.href ? ' <a class="fgx-from" href="' + k.href + '">' + esc(k.from) + ' &rarr;</a>' : '') + '</span></li>'
      }).join('') + '</ol></div>'
  }
  html += '<div class="fgx-do"><p class="fgx-h">What to do next</p><ul>' +
    next.map(function (a) {
      return '<li class="fgx-do-' + a.kind + '"><span class="fgx-do-k">' + (a.kind === 'track' ? 'Track this' : 'Ask your doctor') + '</span><span>' + esc(a.text) +
        (a.href ? ' <a href="' + a.href + '">' + esc(a.cta || 'More') + ' &rarr;</a>' : '') + '</span></li>'
    }).join('') + '</ul></div>'
  sv.innerHTML = html
  copy.appendChild(sv)

  // A page with nothing to lift (a printable checklist, a tool) opens in full.
  if (!know.length) full.open = true
  var mins = me && me.min ? ' · ' + me.min + ' min' : ''
  summary.innerHTML = '<span class="fgx-full-show">Read the full chapter' + mins + ' <i aria-hidden="true">▾</i></span><span class="fgx-full-hide">Close the full chapter <i aria-hidden="true">▴</i></span>'

  // Links into the full chapter open it first.
  var openTo = function (id) {
    var t = id && doc.getElementById(id)
    if (!t || !full.contains(t)) return false
    full.open = true
    requestAnimationFrame(function () { t.scrollIntoView({ block: 'start' }) })
    return true
  }
  doc.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]')
    if (!a) return
    var id = decodeURIComponent(a.getAttribute('href').slice(1))
    if (openTo(id)) { e.preventDefault(); history.replaceState(null, '', '#' + id) }
  })
  if (location.hash) openTo(decodeURIComponent(location.hash.slice(1)))
  addEventListener('hashchange', function () { openTo(decodeURIComponent(location.hash.slice(1))) })

  // Contents.
  var items = heads.map(function (h, i) {
    return '<li><a href="#' + h.id + '"><span>' + pad(i + 1) + '</span>' + esc((h.textContent || '').replace(/\s+/g, ' ').trim()) + '</a></li>'
  })
  if (items.length > 1) {
    toc.innerHTML = '<p>In this chapter</p><ol>' + items.join('') + '</ol>'
    var m = el('details', 'fgx-toc-m')
    m.innerHTML = '<summary>In this chapter · ' + items.length + ' sections</summary><ol>' + items.join('') + '</ol>'
    col.insertBefore(m, col.firstChild)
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
    wrap.classList.add('fgx-solo')
  }

  // 5. Plain-language glossary: the first use of each term on the page.
  var GLOSS = [
    [/\bPANDAS\b/, 'Pediatric Autoimmune Neuropsychiatric Disorders Associated with Streptococcal infections: the strep-triggered form of PANS.'],
    [/\bPANS\b/, 'Pediatric Acute-onset Neuropsychiatric Syndrome: the broader name, when the trigger is another infection or not yet known.'],
    [/\btiters?\b/, 'A blood test number for how many antibodies the body has made against something.'],
    [/\bASO\b/, 'Anti-streptolysin O: a blood test for antibodies to strep. It rises and falls over weeks after an infection.'],
    [/\banti-DNase B\b/i, 'A second blood test for strep antibodies. It peaks later than ASO.'],
    [/\bIVIG\b/, 'Intravenous immunoglobulin: antibodies pooled from donors and given by IV, to calm or support the immune system.'],
    [/\bPCR\b/, 'A test that looks for a germ’s genetic material directly, rather than the body’s antibodies to it.'],
    [/\bIgM\b/, 'An antibody the body makes early in an infection.'],
    [/\bIgG\b/, 'An antibody the body makes later in an infection; it can stay high long after.'],
    [/\bmethylation\b/i, 'A chemical process the body uses to make brain chemicals, switch genes on and off, and clear toxins.'],
    [/\bHerx(?:heimer)?\b/, 'A temporary worsening as germs die off during treatment.'],
    [/\bMCAS\b/, 'Mast cell activation syndrome: immune cells that release histamine too easily.'],
    [/\bCIRS\b/, 'Chronic inflammatory response syndrome: a long-running inflammatory illness often linked to mold.'],
    [/\bmycotoxins?\b/i, 'Toxins made by mold.'],
    [/\bbiofilms?\b/i, 'A protective slime layer germs build that helps them hide from the immune system and medicines.'],
    [/\bbasal ganglia\b/i, 'Deep brain structures involved in movement, habits and mood.'],
    [/\bmolecular mimicry\b/i, 'When a germ looks like the body’s own tissue, so antibodies made against the germ also hit the body.'],
    [/\bLDN\b/, 'Low-dose naltrexone: a very small dose of an old medicine, used to calm the immune system.'],
    [/\bSNPs?\b/, 'A single-letter spelling difference in a gene.'],
    [/\bOAT\b/, 'Organic Acids Test: a urine test that reads energy, gut and nutrient markers.'],
    [/\bERMI\b/, 'A dust test that scores mold DNA in a home.'],
    [/\bARFID\b/, 'Avoidant/restrictive food intake disorder: eating very little, or very few foods, for reasons other than body image.'],
    [/\bco-infections?\b/i, 'Another infection carried along with the main one, such as Bartonella or Babesia with Lyme.'],
  ]
  var SKIP = 'A, H1, H2, H3, H4, TH, BUTTON, SUMMARY, SCRIPT, STYLE, CODE, ABBR, SVG'
  var glossIn = function (scope, done) {
    GLOSS.forEach(function (g, gi) {
      if (done[gi]) return
      var w = doc.createTreeWalker(scope, NodeFilter.SHOW_TEXT, {
        acceptNode: function (t) {
          for (var p = t.parentElement; p && p !== scope; p = p.parentElement) if (SKIP.indexOf(p.tagName) >= 0 || p.classList.contains('fgx-gl')) return NodeFilter.FILTER_REJECT
          return g[0].test(t.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP
        },
      })
      var t = w.nextNode()
      if (!t) return
      var m = t.nodeValue.match(g[0])
      var after = t.splitText(m.index)
      after.splitText(m[0].length)
      var ab = el('abbr', 'fgx-gl')
      ab.tabIndex = 0
      ab.setAttribute('data-def', g[1])
      ab.setAttribute('aria-description', g[1])
      ab.textContent = after.nodeValue
      after.replaceWith(ab)
      done[gi] = 1
    })
  }
  try { glossIn(sv, {}); glossIn(col, {}) } catch (e) { /* the page reads fine without it */ }

  // 6. Next chapter.
  var end = el('div', 'fgx-end')
  var nx = me && me.next
  var nextHtml = nx
    ? '<a class="fgx-next" href="' + nx.href + '"><small>Next chapter · ' + pad(nx.n) + (nx.part !== me.part ? ' · Part ' + pad(nx.part + 1) + ' · ' + D.parts[nx.part].short : '') + '</small><strong>' + nx.title + '</strong><span class="fgx-arrow" aria-hidden="true">&rarr;</span></a>'
    : part
      ? '<a class="fgx-next" href="/learn#' + part.id + '"><small>Back to Part ' + pad(me.part + 1) + '</small><strong>' + part.short + '</strong><span class="fgx-arrow" aria-hidden="true">&rarr;</span></a>'
      : '<a class="fgx-next" href="/learn"><small>The Parent Field Guide</small><strong>All chapters</strong><span class="fgx-arrow" aria-hidden="true">&rarr;</span></a>'
  end.innerHTML =
    '<div class="fgx-end-in">' + nextHtml +
    '<p class="fgx-quiet"><a class="fgx-back" href="/learn">&larr; All chapters</a></p>' +
    '<p class="fgx-disc">Educational, not medical advice. Take what you learn to your child&rsquo;s own doctor.</p></div>'
  full.after(end)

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
