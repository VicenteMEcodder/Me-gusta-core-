const button = document.getElementById("botton");
button.addEventListener("click", function () {
    if (button.textContent.trim() === "Iniciar sesión") {
button.textContent = "Cerrar sesión";
    } else {
button.textContent = "Iniciar sesión";
    }
});
const botonlike= document.getElementById("botonlike");
const modal= document.getElementById("modalcontainer");
const Ok= document.getElementById("Ok");

botonlike.addEventListener("click", () => {
    modal.classList.add("show");
    alert("Gatito Atigrado was liked");
})
Ok.addEventListener("click",() => {
    modal.classList.remove("show");
});

const botonlike1= document.getElementById("botonlike1");
const modal1= document.getElementById("modalcontainer1");
const Ok1= document.getElementById("Ok1");

botonlike1.addEventListener("click", () => {
    modal1.classList.add("show");
    alert("Golden Retriever was liked");
})
Ok1.addEventListener("click",() => {
    modal1.classList.remove("show");
});


let count = 0;
botonlike.addEventListener('click', () => {
    count++;
botonlikeS.textContent = 'Clics: ' + count;
});

const btndefinicion= document.querySelector("#Agregar-Definición")
btndefinicion.addEventListener("click", ()=> {
    btndefinicion.style.display="none";
});
