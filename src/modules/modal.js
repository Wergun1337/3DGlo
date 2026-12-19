const modal = () => {
    const modal = document.querySelector('.popup')
    const buttons = document.querySelectorAll('.popup-btn')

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

    modal.addEventListener('click', (e) => {
        if (!e.target.closest('.popup-content') || e.target.classlist.contains('.popup-close')) {
            modal.style.display = 'none'
        }
    })
}

export default modal