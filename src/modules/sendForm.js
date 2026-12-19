const sendForm = ({ formID }) => {
    const form = document.getElementById(formID)

    const validate = (list) => {
        let success = true
        list.forEach(input => {
            if (!input.classList.contains('success')) {
                success = false
            }
        })

        return success
    }

    const sendData = (data) => {
        return fetch('https://jsonplaceholder.typicode.com/posts', {
            method: 'POST',
            body: JSON.stringify(data),
            headers: { "Content-Type": "application/json" },
        }).then(res => res.json())
    }

    form.addEventListener('submit', (event) => {
        event.preventDefault()

        const formElements = form.querySelectorAll('input')
        const formData = new FormData(form)
        const formBody = {}


        formData.forEach((val, key) => {
            formBody[key] = val
        })

        console.log('submit');

        if (validate(formElements)) {
            sendData(formBody).then(data => {
                console.log(data);
            })
        } else {
            alert('Данные не валидны')
        }
    })
}
