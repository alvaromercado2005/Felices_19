const mensajeCarta = `Felices 19, mi amor. Por fin ya nos sacamos solo dos años, jajaja. Ya paro. ¿Qué decirte? Ya 19 años tienes, mi amor. Sé que el día de tu cumpleaños no es tu día favorito, pero quiero decir que este cumpleaños voy a hacer que sea realmente especial. Aunque no pueda estar junto a ti en este momento, yo prometo que cuando lo celebremos va a ser el mejor día del año. Quiero decirte también que te quiero muchísimo y que estoy súper orgulloso de ti, de todas las cosas que has conseguido día tras día: que estés en la uni, que hayas podido superar todos los imprevistos que te ha puesto la vida. Quiero también decirte que ya por fin es diciembre, que también estoy muy orgulloso de lo fuerte que has sido este Erasmus, que has luchado por nuestra relación como la que más y siempre has estado ahí para mí. Quiero que sepas que ahora me toca a mí cuidarte y ayudarte lo más que pueda en persona para hacerte la persona más feliz de este mundo.

También quiero recordarte todo lo que ha pasado este año juntos, desde nuestro día en San Juanín, que no dejamos de hablar ni un minuto y yo me sentí tan feliz y cómodo contigo, hasta el maravilloso día del cumpleaños de Edu, y cómo nos obligaron, y yo diciéndote que eras muy joven, que tenías 18 años, jajaja. Y ya no: 19 años, que ya suena serio, mi amor. Pero sé que vas a disfrutarlos muchísimo, tanto como los 18, y sobre todo voy a intentar estar ahí para hacerte la mujer más feliz del mundo, porque yo sé que este es el primer cumpleaños de muchísimos.

¡TE AMOOOOOOO MUCHÍSIMOOOOO! ¡FELIZZZZZ CUMPLEAÑOSSSS! Y ESPERO QUE DISFRUTES MUCHÍSIMO DE TU DÍAAA. ¡TE AMOOOOOOOOO! 🤍🤍🤍🤍🤍🤍🤍🤍🤍🤍🤍🤍`;

document.addEventListener("DOMContentLoaded", () => {
    const elementoTexto = document.getElementById("textoCarta");
    const contenedorBtn = document.getElementById("btnVolver");
    let index = 0;
    const velocidad = 85; // Velocidad pausada estilo escritura a mano

    function escribirLetra() {
        if (index < mensajeCarta.length) {
            elementoTexto.innerHTML += mensajeCarta.charAt(index);
            index++;
            setTimeout(escribirLetra, velocidad);
        } else {
            // CUANDO TERMINA DE ESCRIBIR: Hacemos aparecer el botón suavemente
            if (contenedorBtn) {
                contenedorBtn.classList.remove("oculto");
                contenedorBtn.classList.add("visible");
            }
        }
    }

    const intro = document.getElementById("introCarta");
    const papel = document.getElementById("papelCarta");

    // 1. Aparece el mensajito previo
    setTimeout(() => {
        intro.classList.remove("oculto");
        intro.classList.add("visible");
    }, 300);

    // 2. Se desvanece el mensajito
    setTimeout(() => {
        intro.classList.remove("visible");
        intro.classList.add("oculto");
    }, 3800);

    // 3. Aparece la carta y empieza a escribirse
    setTimeout(() => {
        intro.style.display = "none";
        papel.style.display = "";
        void papel.offsetWidth; // fuerza el repintado para que se vea la transición
        papel.classList.remove("oculto");
        papel.classList.add("visible");
        setTimeout(escribirLetra, 800);
    }, 4900);
});