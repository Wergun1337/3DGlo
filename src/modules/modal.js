import animate from './helpers'

const modal = () => {
    const modalBtn = document.querySelector('.popup-btn')
    const modal = document.querySelector('.popup')
    const closeBtn = modal.querySelector('.popup-close')

    modalBtn.addEventListener('click', () => {
        modal.style.display = 'block'
        modal.style.opacity = 0

        animate({
            duration: 500,

            timing(timeFraction) {
                return timeFraction
            },

            draw(progress) {
                modal.style.opacity = progress
                modal.style.transform = `translateY(${20 - progress * 20}px)`
            }
        })
    })

    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none'
    })
}

export default modal