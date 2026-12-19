const modal = () => {
    const modal = document.querySelector('.popup')
    const buttons = document.querySelectorAll('.popup-btn')
    const closeBtn = modal.querySelector('.popup-close')

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            modal.style.display = 'block'
            modal.style.opacity = 0

            let opacity = 0

            const animation = () => {
                opacity += 0.05

                modal.style.opacity = opacity
                modal.style.transform = `translateY(${20 - opacity * 20}px)`

                if (opacity < 1) {
                    requestAnimationFrame(animation)
                }
            }

            requestAnimationFrame(animation)
        })
    })

    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none'
    })
}

export default modal