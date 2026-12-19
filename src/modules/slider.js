const slider = () => {
    const sliderBlock = document.querySelector('.portfolio-content')
    const slides = document.querySelectorAll('.portfolio-item')
    const dotsBlock = document.querySelector('.portfolio-dots')

    slides.forEach((slide, index) => {
        const dot = document.createElement('li')
        dot.classList.add('dot')

        if (index === 0) {
            dot.classList.add('dot-active')
        }

        dotsBlock.append(dot)
    })

    const dots = document.querySelectorAll('.dot')


    const timeInterval = 2000

    let currentsSlide = 0
    let interval

    const prevSlide = (elems, index, strClass) => {
        elems[index].classList.remove(strClass)
    }

    const nextSlide = (elems, index, strClass) => {
        elems[index].classList.add(strClass)
    }

    const autoSlide = () => {
        prevSlide(slides, currentsSlide, 'portfolio-item-active')
        prevSlide(dots, currentsSlide, 'dot-active')
        currentsSlide++

        if (currentsSlide >= slides.length) {
            currentsSlide = 0
        }

        nextSlide(slides, currentsSlide, 'portfolio-item-active')
        nextSlide(dots, currentsSlide, 'dot-active')
    }

    const startSlide = (timer = 1500) => {
        interval = setInterval(autoSlide, timer)
    }

    const stopSlide = () => {
        clearInterval(interval)
    }

    sliderBlock.addEventListener('click', (e) => {
        e.preventDefault()

        if (!e.target.matches('.dot, .portfolio-btn')) {
            return
        }

        prevSlide(slides, currentsSlide, 'portfolio-item-active')
        prevSlide(dots, currentsSlide, 'dot-active')

        if (e.target.matches('#arrow-right')) {
            currentsSlide++
        } else if (e.target.matches('#arrow-left')) {
            currentsSlide--
        } else if (e.target.classList.contains('dot')) {
            dots.forEach((dot, index) => {
                if (e.target === dot) {
                    currentsSlide = index
                }
            })
        }

        if (currentsSlide >= slides.length) {
            currentsSlide = 0
        }

        if (currentsSlide < 0) {
            currentsSlide = slides.length - 1
        }

        nextSlide(slides, currentsSlide, 'portfolio-item-active')
        nextSlide(dots, currentsSlide, 'dot-active')
    })

    sliderBlock.addEventListener('mouseenter', (e) => {
        if (e.target.matches('.dot, .portfolio-btn')) {
            stopSlide()
        }
    }, true)

    sliderBlock.addEventListener('mouseleave', (e) => {
        if (e.target.matches('.dot, .portfolio-btn')) {
            startSlide(timeInterval)
        }
    }, true)

    startSlide(timeInterval)
}

export default slider
