// Copyright 2023-2026 by Eyal Yehowa Gruss, licensed under CC BY 4.0
// Please attribute by linking to a version of this file [e.g. as done in make_footer()], containing these comments
// ECMAScript 2021 (ES12) compatible


const canonical_origin = ''

const pages = {
    "/": {title: "כתיבה אילוצית עברית", alt: "Constrained Hebrew writing", author: "eyalgruss", skip: true},
    "me/": {title: "על אודותיי", alt: "About me", author: "eyalgruss", skip: true},

    "site/": {title: "אודות אסופה ואתר אלו", alt: "About this collection and website"},
    "resen": {title: "רֶסֶן – כתב עת מקוון", alt: "Resen – online journal"},
    "longword": {title: "המילה הפלינדרומית הארוכה בעברית", alt: "Longest palindromic Hebrew word", kw: ["computational", "palindrome", "record"]},
    "squares": {title: "ריבועי הקסם הגדולים בעברית", alt: "Largest magic squares in Hebrew", kw: ["2d 3d", "computational", "hebrew cheatery", "palindrome", "record"]},
    "double": {title: "פלינדרום קפוא־כפול", alt: "Doubly-frozen palindrome", kw: ["cipher", "hebrew cheatery", "new constraint", "palindrome"]},
    "rep": {title: "רֶפלינדרום", alt: "REPalindrome", kw: ["hebrew cheatery", "palindrome"]},
    "cogram": {title: "סכוּמילים", alt: "Cograms and codromes", kw: ["2d 3d", "cipher", "combined forms", "computational", "hebrew cheatery", "new constraint", "palindrome"]},
    "palpal": {title: "פלינדרומים על פלינדרומים", alt: "Palindromes on palindromes", kw: ["combined forms", "hebrew cheatery", "palindrome", "poem", "self-referral", "visual"]},
    "raz/": {title: "פּוּלס רֵוֵורס לוּפּ", alt: "Pulse reverse loop", kw: ["combined forms", "hebrew cheatery", "live code", "palindrome", "poem", "self-referral", "sound", "visual"]},
    "mate": {title: "מט מטמטם", alt: "Fool's mate", kw: ["combined forms", "hebrew cheatery", "palindrome", "poem", "record", "self-referral"]},
    "1e7/": {title: "תו כופה תו ותהפוכות", alt: "Writing lines", kw: ["combined forms", "hebrew cheatery", "palindrome", "poem", "record", "self-referral", "visual"], with: "noamdovev"},
    "cheat": {title: "מִרמת העברית", alt: "Hebrew cheatery", kw: ["discourse", "hebrew cheatery", "palindrome", "self-referral"]},
    "panama": {title: "כי נפל מלשון לועז – עול נושל מלפניך", alt: "Famous English palindromes translated", kw: ["palindrome", "translation"]},
    "bio": {title: "ביו־פלינדרומים", alt: "Bio-palindromes", kw: ["combined forms", "new constraint", "palindrome", "pangram", "record"]},
    "medovev/": {title: "המדובב (בודק פלינדרומים)", alt: "Medovev (palindrome checker)", kw: ["interactive", "palindrome", "pangram", "tool"]},

    "panpan": {title: "פנגרמות מושלמות על פנגרמות מושלמות", alt: "Perfect pangrams on perfect pangrams", kw: ["combined forms", "hebrew cheatery", "pangram", "self-referral"]},
    "undercover": {title: "פנגרמה מושלמת מסתערבת", alt: "Undercover perfect pangram", kw: ["discourse", "hebrew cheatery", "pangram"]},
    "pangrams": {title: "פנגרמות מושלמות מינימליות", alt: "Minimal perfect pangrams", kw: ["combinatorial", "combined forms", "computational", "hebrew cheatery", "new constraint", "pangram", "record"]},
    "twss": {title: "פנגרמה מושלמת שהיא אמרה", alt: "A perfect pangram that she said", kw: ["combined forms", "hebrew cheatery", "pangram", "translation"]},
    "epipangram": {title: "אפיפנגרמה מושלמת מקסימלית", alt: "Maximal perfect epipangram", kw: ["combined forms", "hebrew cheatery", "pangram", "poem"]},
    "pan2d": {title: "פנגרמה מושלמת דו־ממדית", alt: "2D perfect pangram", kw: ["2d 3d", "cipher", "combinatorial", "combined forms", "computational", "hebrew cheatery", "new constraint", "pangram", "poem", "record", "visual"]},
    "pan3d/": {title: "פנגרמה מושלמת תלת־ממדית", alt: "3D perfect pangram", kw: ["2d 3d", "combinatorial", "combined forms", "computational", "hebrew cheatery", "new constraint", "pangram", "poem", "record", "self-referral", "tool", "visual"]},
    "snark/": {title: "כרחש אבמ\"ח וכרחש אדו\"ש", alt: "ABMḤ snark and ADWŠ snark", kw: ["2d 3d", "combinatorial", "computational", "interactive", "new constraint", "pangram", "sound", "visual"]},
    "wordle": {title: "תחפצו ניעקד אסכלה משרבט", alt: "Words for Wordle", kw: ["combinatorial", "computational", "pangram"]},
    "eyal": {title: "אֱיָליטרציה", alt: "Eyalliteration", kw: ["2d 3d", "combined forms", "discourse", "poem", "self-referral", "visual"]},
    "tri": {title: "מילה משולשת בת 15 אותיות", alt: "15-letter triangle word", kw: ["record"]},
    "toki": {title: "הייקו / toki musi aku", alt: "Haiku / toki musi aku", kw: ["combined forms", "poem", "translation"]},
    "crown": {title: "כליל סונטות קומבינטורי", alt: "Combinatorial crown of sonnets", kw: ["combinatorial", "combined forms", "new constraint", "poem"]},
    "namretla": {title: "נְמֵרַת־לֹא", alt: "Namretla", kw: ["cipher", "hebrew cheatery", "poem"], hazard: "flashing"},
    "mirror/": {title: "אמביגרמות מראָה", alt: "Mirror ambigrams", kw: ["2d 3d", "combined forms", "palindrome", "visual"]},

    "eyael": {title: "איעל", alt: "Eyael", kw: ["2d 3d", "visual"]},
    "wabbit/": {title: "נבלֶה בנראה", alt: "Visible recreation", kw: ["cipher", "combined forms", "hebrew cheatery", "palindrome", "poem", "self-referral", "sound", "translation", "visual"], by: "graceslick", hazard: "flashing"},
    "signonet": {title: "סגנונט", alt: "Signonet", kw: ["computational", "interactive", "tool"], with: "eranhadas"},
    "magicspell": {title: "לחשקסם", alt: "Magicspell", kw: ["2d 3d", "combined forms", "poem", "visual"]},
    "otomat/": {title: "אות־וֹמט תאי", alt: "OT‑o‑mata: Letter cellular automata", kw: ["2d 3d", "computational", "interactive", "live code", "new constraint", "self-referral", "visual"], hazard: "flashing"},
    "xx17n": {title: "חרותת / xx17n", alt: "xx17n", kw: ["cipher", "poem", "visual"]},
    "compact/": {title: "דחיסות אורתוגרפית", alt: "Orthographic compactness", kw: ["computational", "data available", "hebrew cheatery"]},
    "freq": {title: "שכיחות האותיות בספרות העברית", alt: "Letter frequencies in Hebrew literature", kw: ["computational", "data available"]},
    "taz": {title: "תחום אוטונומי זמני", alt: "Temporary Autonomous Zone", kw: ["cipher", "computational", "new constraint", "poem", "sound", "visual"]},
    "shirbert": {title: "שירבֵּרט", alt: "ShirBERT", kw: ["computational", "generative", "poem", "tool"]},
    "mynorca": {title: "תו בי תישאר", alt: "Automynorcagrams", kw: ["biblical", "record"]},
    "superanagrams": {title: "אנגרמות־על", alt: "Superanagrams", kw: ["biblical", "combinatorial", "computational", "hebrew cheatery", "new constraint"]},
    "acrostics": {title: "הטרלות עם אקרוסטיכונים", alt: "Trolling with acrostics", kw: ["2d 3d", "cipher", "discourse", "poem", "self-referral", "visual"]},
    "harh/": {title: "הַרְח", alt: "Harḥ", kw: ["poem"]},
    "pow": {title: "הובלה מיטבית", alt: "Optimal transport", kw: ["computational", "visual"]},

    "petri/": {title: "פואטיקת פטרי פטריוטית", alt: "Patriotic Petri Poetry", kw: ["computational", "generative", "live code", "poem", "visual"]},
    "otogram": {title: "אות־וֹגרמה", alt: "OT‑o‑gram: Letter-letter autogram", kw: ["combinatorial", "combined forms", "computational", "pangram", "record", "self-referral"]},
    "hayush": {title: "סדרות היוּש", alt: "Aronson sequences in Hebrew", kw: ["computational", "data available", "record", "self-referral"]},
    "barosh/": {title: "בראש יתברא / יתד בקלשוני", alt: "BaRosh Yitbare / Yated BeKilshoni", kw: ["biblical", "combinatorial", "computational", "data available", "interactive", "live code", "record", "visual"]},
    "psuko/": {title: "הפסוקים הפופולריים בתנ\"ך", alt: "Most popular Bible verses", kw: ["biblical", "computational", "data available", "tool"]},
    "backscrabble/": {title: "שֶשבֶּץ נא", alt: "Backscrabble", kw: ["combinatorial", "computational", "new constraint"], with: "yaeltsabari"},
    "tarefet": {title: "טַרֶפֶת אותיות", alt: "Tarefet (anagram game)", kw: ["interactive"], with: "yaeltsabari"},
    "soc": {title: "רצף של דאגה", alt: "Sequence of concern", kw: ["cipher", "poem"]},
    "laaz/": {title: "לשונות שתיים", alt: "Two tongues", kw: ["biblical", "cipher", "data available", "interactive", "record", "translation", "visual"], hazard: "flashing"},
    "morse/": {title: "עַלִּיזָה בַּתָּא – שִׁירִים מִן הַשְּׁבִי", alt: "Alice in crypts – ballads midst captivity", kw: ["cipher", "computational", "generative", "interactive", "live code", "new constraint", "poem", "tool"], wip: true, skip: true},
    "nekuda": {title: "נקודה.", alt: "Nekuda. (dot)"},
    "hok/": {title: "שערי חוק", alt: "Shaare Hok"},
    "together/": {title: "הכי כיף ביחד", alt: "Most fun together", kw: ["combinatorial", "interactive", "live code", "visual"], wip: true},
    "a_": {title: "א_", kw: ["cipher", "combined forms", "computational", "new constraint", "poem"], wip: true},
}

const authors = {
    "eyalgruss": {
        "name": {"": "איל יהוה גרוּס", "en": "Eyal Yehowa Gruss"},
        "mail": "@gmail.com",
        "web": ".com",
        "twitter": "eyaler",
        "github": "eyaler",
        "sponsors": "eyaler",
        "paypal": "LNJ6F3FR79ARE",
    },

    "eranhadas": {
        "name": {"": "ערן הדס", "en": "Eran Hadas"},
        "web": ".com",
    },

    "graceslick": {
        "name": {"": "גרייס סליק", "en": "Grace Slick"},
    },

    "noamdovev": {
        "name": {"": "נעם דובב", "en": "Noam Dovev"},
        "web": "palindromes.co/",
        "mail": "noamdo@gmail.com",
    },

    "yaeltsabari": {
        "name": {"": "יעל צברי", "en": "Yael Tsabari"},
    }
}

const ui = {
    "": {"next": "הבא", "prev": "הקודם", "lang": "עברית", "theme_name": "עיצוב של מתכנת", "theme": "תבנית", "copyright": "כל הזכויות מורשות", "issue": "גיליון", "translator": "(תרגום)", "with": "נוצר עם", "wip": "(בפיתוח)"},
    "en": {"next": "next", "prev": "prev", "lang": "english", "theme_name": "Designed by a programmer", "theme": "Theme", "copyright": "All rights reversed", "issue": "issue", "translator": "(translator)", "with": "created with", "wip": "(wip)", "dir": "ltr"},
}

const kw_labels = {
    "2d 3d": "רב־ממדי",
    "biblical": "תורני",
    "cipher": "צופן",
    "collection": "אסופה",
    "combinatorial": "קומבינטורי",
    "combined forms": "שילוב אילוצים",
    "computational": "חישובי",
    "data available": "נתונים להורדה",
    "discourse": "שיח באילוצים",
    "generative": "מחולל",
    "hebrew cheatery": "מִרמת העברית",
    "interactive": "אינטראקטיבי",
    "live code": "קוד חי",
    "new constraint": "אילוץ חדש",
    "palindrome": "פלינדרום",
    "pangram": "פנגרמה",
    "poem": "שיר",
    "record": "שיא",
    "self-referral": "מתייחס לעצמו",
    "sound": "צלילים",
    "story": "סיפור",
    "tool": "כלי",
    "translation": "תרגום",
    "visual": "חזותי",
}

const social = {
    "mail": {"url": "mailto:", "label": "&#x2709;&#xfe0e;"},
    "web": {"label": "&#x1f3e0;&#xfe0e;"},
    "twitter": {"url": "x.com", "label": "&#x1f426;"},
    "facebook": {"url": "www.facebook.com", "label": "&#x24d5;"},
    "instagram": {"url": "www.instagram.com", "label": "&#x1f4f7;&#xfe0e;"},
    "github": {"url": "github.com", "label": "&#x1f431;"},
    "sponsors": {"url": "github.com/sponsors", "label": "&hearts;"},
    "paypal": {"url": "www.paypal.com/donate/?hosted_button_id=", "label": "&#x1f4b8;"},
    "subscribe": {"url": "forms.gle", "label": "הרשמה לעדכונים"},
}

const shortcuts = {
    "next": "Alt+PageDown",
    "prev": "Alt+PageUp",
}

const default_copyright_url = "https://creativecommons.org/licenses/by/4.0/"
const default_copyright_label = "(CC)(&#xc6c3;)"
const default_force_new_tab_for_mailto_tel = false
const default_new_tab_for_social = false
const default_new_tab_for_footer = false
const default_reorder_contents = false
const default_reverse_issues_kw = true
const default_row_first = false
const default_show_snippet = false
const default_show_author = true

let author_pages_folder = ''
author_pages_folder = author_pages_folder.replace(/^[./]+|[./]+$/g, '')
const global_is_ios = navigator.platform.startsWith('iP') || navigator.platform == 'MacIntel' && navigator.maxTouchPoints > 1
const global_is_apple = navigator.platform.startsWith('Mac') || global_is_ios
const shift_regex = RegExp('(⇧ ?)?Shift|⇧', 'ig')
const ctrl_regex = RegExp('Ctrl|(⌘ ?)?(Cmd|Command)|⌘', 'ig')
const alt_regex = RegExp('Alt|(⌥ ?)?Opt(ion)?|⌥', 'ig')

function get_lang() {
    const lang = location.search.slice(1).split('&')[0]
    return lang in ui ? lang : Object.keys(ui)[0]
}


const collator = Intl.Collator(document.documentElement.lang, {numeric: true})


function reorder(list_of_strings, lang='', reverse_issues=default_reverse_issues_kw, labels=kw_labels) {
    return Array.from(new Set(list_of_strings), String).sort((a, b) => {
        const a_is_issue = /^\d+$/.test(a)
        const b_is_issue = /^\d+$/.test(b)
        if (!lang) {
            a = labels[a] ?? a
            b = labels[b] ?? b
        }
        return b_is_issue - a_is_issue || (reverse_issues && a_is_issue && b_is_issue ? -1 : 1) * collator.compare(a, b)
    })
}


function get_all_keywords(lang='', reverse_issues=default_reverse_issues_kw, page) {
    const keywords = Object.entries(pages).flatMap(([k, v]) => (k == page || !v.skip) && v.kw || [])
    const ordered = reorder(keywords, lang, reverse_issues)
    if (page == null)
        return ordered
    const counts = keywords.reduce((acc, kw) => (acc[kw] = ++acc[kw] || 1, acc), {})
    const len = Object.values(pages).filter(v => !v.skip).length
    const freq = Object.fromEntries(Object.entries(counts).map(([kw, c]) => [kw, c / len]))
    const entropy = Object.fromEntries(Object.entries(freq).map(([kw, f]) => [kw, -f * Math.log2(f)]))
    const maxent = Math.log2(len)
    const info = Object.fromEntries(Object.entries(entropy).map(([kw, e]) => [kw, e / maxent]))
    return [ordered, Object.fromEntries(ordered.map(kw => [kw, {count: counts[kw], info: info[kw]}]))]  // Note that object keys parsing as integers will appear first in ascending order. See: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...in
}


function soften(s) {
    return s.split(' ').map((w, i) => i ? w : w.replace(/[\p{L}\p{M}\p{N}]\p{Pd}(?=[\p{L}\p{M}\p{N}])/gu, '$&\u200b')).join(' ')
}


function update_href(a, url='', rel) {
    if (url) {
        a.href = url
        if (rel)
            a.rel = rel
        a.removeAttribute('aria-disabled')
    } else {
        a.removeAttribute('href')
        a.removeAttribute('rel')
        a.ariaDisabled = 'true'
    }
}


function make_link(url, label, cls, title, new_tab=false, force_new_tab_for_mailto_tel=default_force_new_tab_for_mailto_tel, rel) {
    const a = document.createElement('a')
    update_href(a, url, rel)
    if (cls) {
        if (typeof cls != 'string')
            cls = cls.join(' ')
        a.className = cls
    }
    if (typeof label == 'string')
        a.innerHTML = soften(label)
    else
        a.appendChild(label)
    if (title)
        a.title = title
    if (new_tab || force_new_tab_for_mailto_tel && (url.startsWith('mailto:') || url.startsWith('tel:')))  // Note that mailto: links in Firefox will not open in new tabs. See: https://bugzilla.mozilla.org/show_bug.cgi?id=646552
        a.target = '_blank'
    return a
}


function get_set_titles(page, lang, elem) {
    page ??= get_page()
    lang ??= get_lang()
    const titles = {label: pages[page]?.title ?? page.split('/')[0], alt: ''}
    if (titles.label.match(/\p{P}$/u))
        titles.label = '\u2068' + titles.label + '\u2069'
    if (pages[page]?.alt) {
        titles.alt = pages[page].alt
        if (titles.alt.match(/\p{P}$/u))
            titles.alt = '\u2068' + titles.alt + '\u2069'
        if (lang)
            [titles.label, titles.alt] = [titles.alt, titles.label]
    }
    if (elem) {
        if (page != null) {
            const suffix = elem.title.match(/\[.*/)
            if (suffix) {  // keyboard shortcut
                titles.label += ' ' + suffix
                titles.alt += ' ' + suffix
            }
        }
        elem.title = titles.label
    }
    return titles
}


function page2url(page, lang, current, hash) {
    if (!page)
        return ''
    current ??= get_page()
    lang ??= get_lang()
    let url = (page == '/' ? '.' : page) + (page.includes('.') || page.endsWith('/') ? '' : '.html') + (lang && '?' + lang) + (hash ? '#' + hash.replace(/^#/, '') : '')
    if (current.match(/.\//) || author_pages_folder && decodeURI(location.pathname).includes(`/${author_pages_folder}/`))
        url = '../' + url
    return url
}


function open_internal_link(elem, replace) {
    const [page, ...hash] = elem.hash.replace(/^#|\?.*/g, '').split('#')
    const url = page2url(page, elem.hash.match(/\?(.*)/)?.[1] || elem.search.slice(1) || null, null, hash.join('#'))
    if (replace)
        location.replace(url)
    else
        elem.href = url
    return url
}


function sanitize(kw) {
    return String(kw).replace(/\W/g, '').toLowerCase()
}


function merge(...lists) {
    return lists.map(list => list ?? []).flat()
}


function get_make_author(page, lang, elem, new_tab_for_social=default_new_tab_for_social) {
    page ??= get_page()
    lang ??= get_lang()
    const pp = pages[page]
    const translators = merge(pp.trans, pp.translation, pp.translator, pp.translators)
    const collaborators = merge(pp.colab, pp.colabs, pp.collab, pp.collabs, pp.collaboration, pp.collaborator, pp.collaborators, pp.with)
    let keys = [...new Set(merge(pp.author, pp.authors, pp.by, translators, collaborators))]
    if (elem && authors && !keys.length)
        keys = Object.keys(authors).slice(0, 1)
    const all_names = []
    const all_alt_names = []
    let have_with
    keys.forEach(key => {
        const author = authors[key]
        const names = author?.name
        let name = key

        let h2
        if (elem) {
            h2 = document.createElement('h2')
            h2.className = 'author'
        }

        let alt_name
        if (names) {
            name = names[lang] || names[''] || Object.values(names)[0] || name
            alt_name = Object.entries(names).find(([k, v]) => k != lang && v)?.[1]
            if (translators.includes(key) || collaborators.includes(key)) {
                const alt_langs = Object.keys(ui).filter(k => k != lang)
                if (alt_langs.length) {
                    if (translators.includes(key))
                        alt_name += ' ' + ui[alt_langs[0]].translator
                    if (!have_with && collaborators.includes(key))
                        alt_name = ui[alt_langs[0]].with + ' ' + alt_name
                }
            }
            if (elem && alt_name && alt_name != name)
                h2.title = alt_name
        }
        if (translators.includes(key))
            name += ' ' + ui[lang].translator
        if (!have_with && collaborators.includes(key)) {
            name = ui[lang].with + ' ' + name
            have_with = true
        }

        all_names.push(name)
        all_alt_names.push(alt_name || name)

        if (elem) {
            const a = h2.appendChild(make_link('', name))
            let url = key
            if (author_pages_folder)
                url = author_pages_folder + '/' + url
            url = page2url(url, lang, page, key)
            if (url != page)
                fetch(url, {method: 'HEAD'}).then(response => {if (response.ok) update_href(a, url, 'author')})

            const networks = Object.keys(author || {}).filter(k => k != 'name' && k in social)
            if (networks.length) {
                const span = h2.appendChild(document.createElement('span'))
                span.className = 'social'
                networks.forEach(net => {
                    if (span.innerHTML)
                        span.innerHTML += ' '
                    let prefix = ''
                    if (!author[net].match(/[:/]/) && social[net].url)
                        prefix = social[net].url
                        if (!prefix.match(/:(?!\/\/)|[/=]$/))
                            prefix += '/'
                    if (!prefix.includes(':'))
                        prefix = 'https://' + prefix
                    if (author[net].match(/^([.@]|$)/))
                        author[net] = key + author[net]
                    const a = span.appendChild(make_link(prefix + author[net] + (social[net].suffix || ''), social[net].label, net, net[0].toUpperCase() + net.slice(1), new_tab_for_social))
                    a.style.setProperty('--label', JSON.stringify(a.textContent))
                })
            }
            elem.appendChild(h2)
        }
    })
    return [all_names, all_alt_names]
}


function make_contents(show_snippet=default_show_snippet, show_author=default_show_author, row_first=default_row_first) {
    const contents = get_page()
    const lang = get_lang()
    const all_keywords = get_all_keywords(lang)
    const contents_authors = get_make_author(contents, lang)[0].join()
    const div = document.createElement('div')
    div.className = 'contents'
    div.classList.toggle('row_first', row_first)
    for (const page in pages) {
        if (pages[page].skip)
            continue

        const titles = get_set_titles(page, lang)
        const a = make_link(page2url(page, lang, contents), titles.label, null, titles.alt)

        if (show_snippet && page.endsWith('/')) {
            const img = new Image()
            img.alt = 'תצוגה מקדימה של ' + titles.label
            img.onload = () => a.prepend(img)
            img.src = page + 'snippet'
        }

        new Set(merge(pages[page].hazard, pages[page].hazards)).forEach(hazard => {
            const meta = a.appendChild(document.createElement('meta'))
            meta.setAttribute('itemprop', 'accessibilityHazard')
            meta.content = hazard
            a.setAttribute('itemscope', '')
        })

        const p = document.createElement('p')
        p.classList.add(...all_keywords.filter(kw => pages[page].kw?.map(String).includes(kw)).map(kw => '_' + sanitize(kw)))
        p.id = 'page_' + div.childElementCount
        p.appendChild(a)

        let span
        if (pages[page].wip) {
            span = p.appendChild(document.createElement('span'))
            const s = span.appendChild(document.createElement('span'))
            s.classList.add('wip')
            s.textContent = ui[lang].wip
        }

        if (show_author) {
            let [authors, alt_authors] = get_make_author(page, lang)
            if (authors.join() != contents_authors)
                authors.forEach((author, i) => {
                    span ??= p.appendChild(document.createElement('span'))
                    const s = span.appendChild(document.createElement('span'))
                    s.textContent = author
                    if (alt_authors[i] != author)
                        s.title = alt_authors[i]
                })
        }
        div.appendChild(p)
    }
    document.body.appendChild(div)
}


function iframe_load_handler() {
    if (this.contentDocument.title == '404 Not Found') {
        this.remove()
        return
    }
    const nav = this.contentDocument.querySelector('nav')
    if (nav)
        nav.style.display = 'none'
    const footer = this.contentDocument.querySelector('footer')
    if (footer)
        footer.style.visibility = 'hidden'
    this.contentDocument.documentElement.style.overflowY = 'clip'  // Prevent redundant scrollbars in Chrome
    new ResizeObserver(() => {
        const h = this.contentDocument.documentElement.scrollHeight
        if (h >= 10800)
            console.warn(`Truncated height of ${this.contentDocument.title} from ${h}`)
        this.style.height = h + 'px'
    }).observe(this.contentDocument.documentElement)  // Note: vh units will be relative to the iframe and may cause excessive heights
}


function export_all(lang, skip=true) {
    document.body.replaceChildren()
    document.body.style.paddingInline = 0
    if (skip !== true && skip !== false)
        skip = [skip].flat()
    for (const page in pages)
        if (page == '/' || (skip !== true || !pages[page].skip) && (!Array.isArray(skip) || !skip.includes(page))) {
            const iframe = document.createElement('iframe')
            iframe.className = 'export'
            iframe.onload = iframe_load_handler
            iframe.src = page2url(page, lang)
            document.body.appendChild(iframe)
        }
}


function is_shortcut(event, shortcut, ignore_mod) {
    shortcut = shortcut.toLowerCase().replace(/[⇧⌘⌥] ?(?=[sco])/g, '').split(/ ?[+-] ?(?!$)/)
    let shortcut_key = shortcut.pop()
    if (shortcut_key == 'space')
        shortcut_key = ' '
    else if (shortcut_key == 'plus')
        shortcut_key = '+'
    else if (shortcut_key == 'minus')
        shortcut_key = '-'
    let event_key = event.key.toLowerCase()
    if (shortcut_key == '+' && event.code == 'Equal' && !'-_'.includes(event.key)
        || shortcut_key == '-' && event.code == 'Minus' && !'+?\\'.includes(event.key)
        || event.code == 'Digit' + shortcut_key  // For AZERTY keyboard
        || !event_key.match(/^[a-z]$/) && event.code == 'Key' + shortcut_key.toUpperCase())  // For Hebrew keyboard
        event_key = shortcut_key
    return event_key == shortcut_key && (ignore_mod || event.shiftKey == (shortcut.includes('shift') || shortcut.includes('⇧')) && (event.ctrlKey != global_is_apple && event.metaKey == global_is_apple) == (shortcut.includes('ctrl') || shortcut.includes('cmd') || shortcut.includes('command') || shortcut.includes('⌘')) && (event.getModifierState?.('AltGraph') || event.altKey) == (shortcut.includes('alt') || shortcut.includes('opt') || shortcut.includes('option') || shortcut.includes('⌥')))
}


function add_shortcut(elem, shortcut, ignore_mod) {
    if (shortcut) {
        elem.ariaKeyShortcuts = shortcut.replace(/ ?[+-] ?(?!$)/g, '+')
                                        .replace(shift_regex, 'Shift')
                                        .replace(ctrl_regex, global_is_apple ? 'Meta' : 'Control')
                                        .replace(alt_regex, 'Alt').replace(/ $/, 'Space').replace(/\+$/, 'plus')
        addEventListener('keydown', event => {
            if (is_shortcut(event, shortcut, ignore_mod)) {
                event.preventDefault()
                elem.click()
            }
        })
    }
}


function label_shortcut(shortcut) {
    return shortcut.replace(shift_regex, global_is_apple ? '⇧ Shift' : 'Shift')
                   .replace(ctrl_regex, global_is_apple ? '⌘ Cmd' : 'Ctrl')
                   .replace(alt_regex, global_is_apple ? '⌥ Opt' : 'Alt')
}


function add_nav_element(nav, url, label, cls, delta=0, key) {
    let title
    if (key)
        title = `[${label_shortcut(key)}]`
    const elem = nav.appendChild(make_link(url, label, ['nowrap', cls], title))
    if (delta != null)
        elem.style.marginInlineEnd = 1.5 + Math.max(delta, 0) + 'em'
    add_shortcut(elem, key)
    return elem
}


function get_page() {
    const path = decodeURI(location.pathname)
    const page = path.match(/([^/]*?\/?)(index)?(\.html)?$/)[1]
    if (page in pages)
        return page
    const folder = path.match(/([^/]*?\/?)[^\/]*$/)[1]
    if (folder in pages)
        return folder
    return '/'
}


function get_width(text, elem, units='em') {  // Note: If the font has not completed loading, this may cause CSS parsing errors and return an inaccurate result
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    elem ??= document.body
    const style = getComputedStyle(elem)
    ctx.font = style.font
    ctx.letterSpacing = style.letterSpacing  // Does not work in Safari
    const width = ctx.measureText(text).width
    if (units == 'px')
        return width
    else if (units == 'vw')
        return width * 100 / innerWidth
    else if (units == 'vh')
        return width * 100 / innerHeight
    else if (units == 'em')
        return width / parseFloat(ctx.font)
    throw Error('Not implemented')
}


function set_next_prev_page(page, next, prev, lang, url_kw) {
    const list = Object.keys(pages).filter(p => !pages[p].skip && (!url_kw || pages[p].kw?.map(sanitize).includes(url_kw)))
    const index = list.indexOf(page)
    const next_page = list[(index+1) % list.length] ?? ''
    const prev_page = list[(Math.max(index, 0)-1+list.length) % list.length] ?? ''
    update_href(next, page2url(next_page, lang, null, url_kw), 'next')
    get_set_titles(next_page, lang, next)
    update_href(prev, page2url(prev_page, lang, null, url_kw), 'prev')
    get_set_titles(prev_page, lang, prev)
}


function get_kw_label(kw, lang='') {
    let label = lang ? kw : kw_labels[kw] ?? kw
    if (kw.match(/^\d+$/)) {
        if (!lang && !label.includes(' – '))
            label = kw + ' – ' + label
        label = ui[lang].issue + ' ' + label
    }
    return label
}


function make_header(nav_only=false, reverse_issues_kw=default_reverse_issues_kw, reorder_contents=default_reorder_contents, new_tab_for_social=default_new_tab_for_social) {
    const page = get_page()
    const pp = pages[page]
    const lang = get_lang()
    const [all_keywords, all_keywords_stats] = get_all_keywords(lang, reverse_issues_kw, page)
    const titles = get_set_titles(page, lang)
    document.title = titles.label
    if (canonical_origin) {
        const link = document.head.appendChild(document.createElement('link'))
        link.rel = 'canonical'
        link.href = new URL(page, canonical_origin)
    }


    // nav:

    let index_title = get_set_titles('/', lang).label
    const is_mobile = matchMedia('(max-width: 480px), (max-height: 480px)').matches
    if (is_mobile)
        index_title = index_title.split(' ').slice(0, lang ? 1 : 2).join(' ')
    const url = page2url('.', lang, page)
    const parent = location.pathname == '/' ? '' : decodeURI(new URL('..', new URL(url, location)).href).split('/').slice(-2)[0]
    const nav = document.createElement('nav')
    if (ui[lang].dir && ui[lang].dir != document.documentElement.dir)
        nav.dir = ui[lang].dir
    let diff = get_width(index_title, nav) - get_width(parent, nav)
    let span, back, keywords, trans
    if (page == '/') {
        const bdi = document.createElement('bdi')
        bdi.textContent = parent
        add_nav_element(nav, parent ? '..' : '', bdi, 'back', diff, shortcuts.back)
        keywords = all_keywords
    } else {
        add_nav_element(nav, url, index_title, 'back', -diff, shortcuts.back)
        keywords = reorder(pp.kw, lang, reverse_issues_kw)
    }

    let url_kw = sanitize(decodeURIComponent(location.hash))
    if (!keywords.map(sanitize).includes(url_kw))
        url_kw = ''
    if (page != '/' && url_kw)
        keywords.unshift(keywords.splice(keywords.map(sanitize).indexOf(url_kw), 1)[0])

    span = document.createElement('span')
    const next = add_nav_element(span, '', ui[lang].next, 'next', 0, shortcuts.next)
    const prev = add_nav_element(span, '', ui[lang].prev, 'prev', null, shortcuts.prev)
    nav.appendChild(span)
    set_next_prev_page(page, next, prev, lang, url_kw)

    const alt_langs = Object.keys(ui).filter(k => k != lang)
    if (alt_langs.length)
        trans = add_nav_element(nav, page2url(page, alt_langs[0], page, location.hash), ui[alt_langs[0]].lang.slice(0, is_mobile ? 2 : undefined), 'trans')

    if (nav_only instanceof Node)
        nav_only.appendChild(nav)
    else
        document.body.appendChild(nav)
    if (nav_only)
        return titles.label


    // header:

    const header = document.createElement('header')
    let button
    if (keywords.length) {
        const css = document.head.querySelector('link[rel=stylesheet]:not([href^=data])').sheet
        const div = document.createElement('div')
        div.className = 'kw'

        function kw_handler() {
            const on = this.classList.toggle('on')
            const prefix = '.contents > p:not(.'
            const rules = css.cssRules
            let found
            for (let i = 0; i < rules.length; i++)
                if (found = rules[i].selectorText?.slice(prefix.length, -1) == this.id.replace(/^kw/, '')) {
                    css.deleteRule(i)
                    break
                }
            if (!found)
                css.insertRule(`${prefix}${this.id.replace(/^kw/, '')}) {color: var(--fg_verydim) !important}`)
            const buttons_on = div.querySelectorAll('.on')
            kw_x.style.visibility = buttons_on.length ? 'inherit' : 'hidden'
            if (buttons_on.length > 1)
                sessionStorage.kw = JSON.stringify(Array.from(buttons_on, e => e.id))
            else
                delete sessionStorage.kw
            const page_items = document.querySelectorAll('.contents > p')
            if (buttons_on.length == 1 || url_kw) {
                url_kw = buttons_on.length == 1 ? buttons_on[0].id.slice(3) : ''
                history.replaceState(history.state, '', '#' + url_kw)
                if (trans)
                    trans.hash = url_kw
                set_next_prev_page(page, next, prev, lang, url_kw)
                page_items.forEach(p => p.firstChild.hash = p.classList.contains('_' + url_kw) ? url_kw : '')
            }
            const fg_rgb = getComputedStyle(document.documentElement).color
            page_items.forEach(p => {
                const enabled = getComputedStyle(p).color == fg_rgb
                p.querySelectorAll(':scope > a').forEach(a => {
                    if (enabled)
                        a.removeAttribute('aria-disabled')
                    else
                        a.ariaDisabled = 'true'
                })
            })
            if (reorder_contents)
                document.querySelector('.contents').append(...[...page_items].sort((a, b) => (getComputedStyle(b).color == fg_rgb) - (getComputedStyle(a).color == fg_rgb) || a.id.split('_')[1] - b.id.split('_')[1]))
            if (on && this.id.match(/^kw_\d+$/))
                buttons_on.forEach(e => {if (e != this && e.id.match(/^kw_\d+$/)) e.click()})
        }

        keywords.forEach((kw, button_index) => {
            button = document.createElement(page == '/' ? 'button' : 'a')
            if (button.tagName.toLowerCase() == 'a')
                button.rel = 'tag'
            button.id = 'kw_' + sanitize(kw)
            const label = get_kw_label(kw, lang)

            let alt = ''
            if (trans) {
                alt = get_kw_label(kw, alt_langs[0])
                if (alt == label)
                    alt = ''
            }

            button.textContent = label
            button.title = `${alt}\nworks=${all_keywords_stats[kw].count}\ninfo=${(all_keywords_stats[kw].info * 100).toFixed(1)}%`.trim()
            if (page == '/') {
                button.onclick = kw_handler
                css.insertRule(`body:has(.${button.id.replace(/^kw/, '')}:hover, .${button.id.replace(/^kw/, '')} > :focus-visible) #${button.id} {border-color: var(--on)}`)
            } else {
                button.className = 'always_on'
                button.classList.toggle('persistent', !button_index && url_kw)
                button.href = page2url('.', lang, page, button.id.slice(3))
            }
            div.appendChild(button)
        })
        if (page == '/') {
            button = div.appendChild(document.createElement('button'))
            button.ariaLabel = 'הסר את כל המסננים'
            button.id = 'kw_x'
            button.textContent = 'X'
            button.onclick = () => div.querySelectorAll('.on').forEach(e => e.click())
        }
        header.appendChild(div)
    }
    const en_title = lang == 'en' ? titles.label : titles.alt
    const h1 = document.createElement('h1')
    h1.id = 'h1'
    if (pp.logo) {
        const img = new Image()
        img.alt = titles.label
        img.src = pp.logo
        h1.appendChild(img)
        h1.title = en_title ?? titles.label
    } else {
        h1.textContent = soften(titles.label)
        if (titles.alt)
            h1.title = titles.alt
    }
    header.appendChild(h1)
    const desc = []
    if (en_title)
        desc.push(en_title)
    if (pp.author || pp.authors || pp.by || pp.trans || pp.translation || pp.translator || pp.translators || pp.colab || pp.colabs || pp.collab || pp.collabs || pp.collaboration || pp.collaborator || pp.collaborators || pp.with) {
        const current_authors = get_make_author(page, lang, header, new_tab_for_social)[lang != 'en' | 0].join(', ')
        if (current_authors)
            desc.push(current_authors)
    }
    document.currentScript.parentElement.appendChild(header)

    if (desc.length) {
        const meta = document.head.appendChild(document.createElement('meta'))
        meta.content = desc.join(', ')
        meta.name = 'description'
    }
    if (page == '/')
        addEventListener('load', () => {
            if (url_kw)
                document.getElementById('kw_' + url_kw)?.click()
            else if (sessionStorage.kw) {
                JSON.parse(sessionStorage.kw).forEach(kw => document.getElementById(kw).click())
            }
        })
    else
        delete sessionStorage.kw
    return titles.label
}


function nav_wrapper() {
    customElements.define('nav-wrapper', class extends HTMLElement {})
    const wrapper = document.body.appendChild(document.createElement('nav-wrapper'))
    wrapper.classList.add('root')
    const shadow = wrapper.attachShadow({mode: 'open'})
    const link = shadow.appendChild(document.createElement('link'))
    link.rel = 'stylesheet'
    link.onload = () => make_header(shadow)
    link.href = `${get_page().endsWith('/') ? '../' : ''}style.css`
}


function make_footer(copyright_url=default_copyright_url, copyright_label=default_copyright_label, new_tab_for_footer=default_new_tab_for_footer) {
    const lang = get_lang()
    const footer = document.createElement('footer')
    const div = footer.appendChild(document.createElement('div'))
    let span = div.appendChild(document.createElement('span'))
    span.innerHTML += ui[lang].theme + ':&nbsp;'
    span.appendChild(make_link([...document.scripts].flatMap(s => s.src || [])[0], ui[lang].theme_name, 'nowrap', null, new_tab_for_footer))

    if (ui[lang].copyright) {
        span = div.appendChild(document.createElement('span'))
        span.appendChild(make_link(copyright_url, ui[lang].copyright, 'nowrap', null, new_tab_for_footer, null, 'license'))
        span.innerHTML += '&nbsp;'
        const bdi = span.appendChild(document.createElement('bdi'))
        bdi.className = 'nowrap'
        bdi.innerHTML = copyright_label
    }

    document.body.appendChild(footer)
}


function textarea_writeln(textarea, line='', chars_for_reset=500000) {
    const selection_start = textarea.selectionStart
    const selection_end = textarea.selectionEnd
    const should_scroll = (textarea.scrollTop + 1 >= textarea.scrollHeight - textarea.clientHeight || textarea.clientHeight != textarea.dataset.height || textarea.clientWidth != textarea.dataset.width) && selection_start == selection_end
    if (!line && textarea.textLength > chars_for_reset) {
        should_scroll = true
        textarea.value = textarea.value.match(/(^|\n)\n/) ? textarea.value.split(/(^|\n)(?=\n)/).pop() : ''
    }
    textarea.value += line + '\n'
    if (should_scroll) {
        textarea.scrollTop = textarea.scrollHeight
        textarea.dataset.height = textarea.clientHeight
        textarea.dataset.width = textarea.clientWidth
    } else if (selection_start != selection_end) {  // Needed for restoring the selection after value change. Note: In Firefox this will scroll the selection into view
        textarea.selectionStart = selection_start
        textarea.selectionEnd = selection_end
    }
}


function sidebyside_align(...elems) {
    (elems.length ? elems : document.querySelectorAll('.sidebyside')).forEach(elem => {
        const lines = elem.textContent.split('\n')
        const maxlen = Math.max(...lines.map(line => get_width(line, elem)))
        elem.style.setProperty('--sidebyside_long_line', JSON.stringify(lines.find(line => get_width(line, elem) == maxlen)))
    })
}


let last_cursor_time = 0


function show_hide_cursor(event_or_elem) {
    const now = Date.now()
    if (now - last_cursor_time < 500)
        return
    last_cursor_time = now
    let elem = event_or_elem.currentTarget || event_or_elem
    if (elem == window)
        elem = document.body
    elem.classList.add('hide_cursor')
    elem.classList.remove('show_cursor')
    elem.offsetWidth  // Restart animation. See: https://css-tricks.com/restart-css-animation/
    elem.classList.add('show_cursor')
}


function remove_diacritics(s) {
    return s.replace(/[\u200c\u200d]*[\u034f\u0591-\u05bd\u05bf-\u05c9][\u200c\u200d]*/g, '')
}


addEventListener('keydown', event => {
    const elem = event.target
    if (event.key == 'Escape' && !event.shiftKey && !event.ctrlKey && !event.metaKey && !event.altKey && !event.getModifierState?.('AltGraph')
        && elem.selectionStart != elem.selectionEnd) {  // Remove selection
        const caret = elem.selectionDirection == 'forward' ? elem.selectionEnd : elem.selectionStart
        elem.setSelectionRange(caret, caret)
    } else if (event.key == '~')
        document.body.classList.toggle('psycler')
})


// FULLSCREEN


let wake_lock


function request_wake_lock() {
    navigator.wakeLock?.request('screen').then(lock => wake_lock = lock).catch(e => console.warn(e.message))
}


function visibility_change_handler() {
    if (wake_lock && document.visibilityState == 'visible')
        request_wake_lock()
}


function toggle_fullscreen(event_or_elem, landscape=true, target_screen, elem) {
    event_or_elem?.preventDefault?.()
    elem ??= event_or_elem?.currentTarget || event_or_elem
    const was_not_fullscreen_before = !document.fullscreenElement
    if (elem.requestFullscreen)  // Not supported on iPhone
        if (was_not_fullscreen_before) {
            if (!elem.dataset.has_fullscreen_handler) {
                elem.dataset.has_fullscreen_handler = true
                elem.addEventListener('fullscreenchange', () => {
                    if (elem.classList.toggle('fullscreen')) {
                        if (landscape)
                            screen.orientation?.lock?.('landscape').catch(e => console.warn(e.message))
                        request_wake_lock()
                        document.addEventListener('visibilitychange', visibility_change_handler)
                    } else
                        wake_lock?.release().then(() => wake_lock = null)
                })
            }
            elem.requestFullscreen({navigationUI: 'hide', screen: target_screen || undefined}).catch(e => console.warn(e.message))
        } else
            document.exitFullscreen()
    return was_not_fullscreen_before
}


if (!document.documentElement.requestFullscreen)  // For iPhone
    document.documentElement.classList.add('no_fullscreen')
