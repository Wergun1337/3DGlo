const animate = ({ duration, draw, timing }) => {
    const start = performance.now()

    requestAnimationFrame(function animateFrame(time) {
        let timeFraction = (time - start) / duration

        if (timeFraction > 1) {
            timeFraction = 1
        }

        const progress = timing(timeFraction)

        draw(progress)

        if (timeFraction < 1) {
            requestAnimationFrame(animateFrame)
        }
    })
}

export default animate