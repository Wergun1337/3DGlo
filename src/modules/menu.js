
const menu = () => {
    const menuBtn = document.querySelector('.menu')
    const menu = document.querySelector('menu')

    const handleMenu = () => {
        menu.classList.toggle('active-menu')
    }

    menuBtn.addEventListener('click', handleMenu)

    menu.addEventListener('click', (e) => {
        if (
            e.target.closest('.close-btn') ||
            e.target.closest('ul>li>a')
        ) {
            handleMenu()
        }
    })
}

export default menu
