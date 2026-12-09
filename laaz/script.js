const first_names = ['אברהם', 'ברדהואל', 'ברכהיהו', 'גברביאל', 'גרדליא', 'דרגיאל', 'זכריהו', 'זרובבאל', 'רואיאל', 'רזיאל']
const last_names = ['דבש מאל', 'מעלי מעלומיאל', 'מקוראל', 'שאלגביאל', 'שאלהיאל', 'שאלטואל', 'שבלדליא', 'שלויאל', 'שמואל']

first.textContent = first_names[Math.random() * first_names.length | 0]
last.textContent = last_names[Math.random() * last_names.length | 0]

const delay_ms = 200
main.style.setProperty('--delay_ms', delay_ms + 'ms')

document.querySelectorAll('.grams, .verses').forEach(elem => {
    elem.querySelectorAll('p').forEach(p => p.innerHTML = p.textContent.replace(/\p{L}\u05be?/gu, '<span>$&</span>').replace(/\S+/g, '<span>$&</span>'))
    if (elem.classList.contains('verses'))
        elem.parentElement.appendChild(elem.cloneNode(true))
})

function decipher(part, delay_ms, index=0) {
    const grams = part.querySelectorAll('.grams')
    part.querySelectorAll('.verses').forEach((verses, i) => {
        const spans = verses.querySelectorAll('span > span')
        const len = spans.length
        const rows = len == 300 ? 3 : 5
        if (index == len) {
            index = 0
            delay_ms *= .5
            part.style.setProperty('--delay_ms', delay_ms + 'ms')
        }
        const row = index % rows
        const col = index / rows | 0
        let verse_index
        if (row % 2)
            verse_index = (row+1)*len/rows - 1 - col
        else
            verse_index = row*len/rows + col
        const span = spans[verse_index]
        span.dataset.group = `${len}_${index}`
        
        if (!i || grams.length > 1) {
            const letter = grams[i].querySelectorAll('span > span')[i ? index%75*4 + index/75 | 0 : index]
            letter.dataset.group = span.dataset.group 
            const from = letter.getBoundingClientRect()
            const to = span.getBoundingClientRect()
            span.style.setProperty('--x', from.x - to.x + 'px')
            span.style.setProperty('--y', from.y - to.y + 'px')
            span.addEventListener('animationend', () => {
                letter.classList.remove('highlight')
                span.style.visibility = 'visible'
                span.classList.remove('move')
                if (i) {
                    letter.classList.add('sustain')
                    span.classList.add('sustain')
                }
            })
            letter.classList.add('highlight')
            span.classList.add('move')
        } else
            span.classList.add('reveal')
    })

    setTimeout(decipher, delay_ms, part, delay_ms, index + 1)
}

main.querySelectorAll(':scope > div').forEach(elem => {
    new IntersectionObserver((e, o) => {
        if (e[0].isIntersecting) {
            o.unobserve(e[0].target)
            elem.classList.add('nopan')
            decipher(elem, delay_ms)
        }
    }).observe(elem.lastElementChild)
})

function clear_hover() {
    main.querySelectorAll('.hover').forEach(e => e.classList.remove('hover'))
}

function toggle_group(event) {
    const elem = event.target
    clear_hover()
    if (elem.matches('[data-group]'))
        main.querySelectorAll(`[data-group="${elem.dataset.group}"]`).forEach(e => e.classList.add('hover'))
}

main.addEventListener('pointerdown', e => e.target.releasePointerCapture(e.pointerId))
main.addEventListener('pointerover', toggle_group)
main.addEventListener('pointerleave', clear_hover)
addEventListener('blur', clear_hover)