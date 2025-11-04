document.addEventListener('DOMContentLoaded', function () {
    var form = document.getElementById('contactForm');
    var result = document.getElementById('formResult');

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        var name = document.getElementById('name').value.trim();
        var email = document.getElementById('email').value.trim();
        var message = document.getElementById('message').value.trim();

        if (!name || !email || !message) {
            result.textContent = 'Por favor completa todos los campos.';
            return;
        }

        result.textContent = 'Mensaje enviado. Gracias, ' + name + '.';
        form.reset();
        setTimeout(function () {
            result.textContent = '';
        }, 5000);
    });
});