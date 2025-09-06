function fechaYHora() {
            const now = new Date();
            const date = now.toLocaleDateString();
            const time = now.toLocaleTimeString();

            const dateTimeElement = document.getElementById('datetime');
            dateTimeElement.innerText = `Fecha: ${date}, Hora: ${time}`;
        }

        fechaYHora();

        setInterval(fechaYHora, 1000);

        document.addEventListener("DOMContentLoaded", function() {
            const inputName = document.getElementsByName("name")[0];
            const inputPassword = document.getElementsByName("password")[0];
            const btnEnviar = document.getElementById("btn-enviar");

            function checkInputs() {
                if (inputName.value.trim() !== "" && inputPassword.value.trim() !== "") {
                    btnEnviar.disabled = false;
                } else {
                    btnEnviar.disabled = true;
                }
            }

            inputName.addEventListener("input", checkInputs);
            inputPassword.addEventListener("input", checkInputs);

            //desactivar el botón
            btnEnviar.disabled = true;
        });