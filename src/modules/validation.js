const validation = () => {
    const forms = document.querySelectorAll('#form1, #form2, #form3')

    const patterns = {
        text: /[^А-Яа-яЁё -]/g,
        email: /[^a-zA-Z0-9@._!~*'-]/g,
        tel: /[^0-9()-]/g
    }

    // Валидация трёх форм
    forms.forEach(form => {
        const inputs = form.querySelectorAll(
            'input[type="text"], input[type="email"], input[type="tel"], textarea'
        )

        inputs.forEach(input => {
            let pattern

            if (input.type === 'email') {
                pattern = patterns.email
            } else if (input.type === 'tel') {
                pattern = patterns.tel
            } else {
                pattern = patterns.text
            }

            input.addEventListener('input', () => {
                const oldValue = input.value
                const cursor = input.selectionStart

                const newValue = oldValue.replace(pattern, '')

                if (oldValue !== newValue) {
                    input.value = newValue

                    if (Number.isInteger(cursor)) {
                        const newCursor = oldValue
                            .slice(0, cursor)
                            .replace(pattern, '').length

                        input.setSelectionRange(newCursor, newCursor)
                    }
                }
            })
        })
    })

    // Валидация полей калькулятора
    const calcInputs = document.querySelectorAll(
        '.calc-square, .calc-count, .calc-day'
    )

    calcInputs.forEach(input => {
        input.addEventListener('input', () => {
            input.value = input.value.replace(/[^0-9]/g, '')
        })
    })
}

export default validation
