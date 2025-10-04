
/*_________Mapa_________*/

let options = {
  enableHighAccuracy: true,
  timeout: 5000,
  maximumAge: 0
};

if (navigator.geolocation) {
  navigator.geolocation.getCurrentPosition(success, error, options);
} else {
  loadMap(41.65607532412229, -0.9974982185181926);
}

function success(position) {
  let latitude = position.coords.latitude;
  let longitude = position.coords.longitude;

  loadMap(latitude, longitude);
}

function error(err) {
  console.warn("Geolocalización denegada o error: ", err);
  loadMap(41.65607532412229, -0.9974982185181926);
}

function loadMap(lat, lng) {
  let map = L.map('map', {
    center: [lat, lng],
    zoom: 10
  });

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: 'Mi OpenStreetMap'
  }).addTo(map);

  L.Routing.control({
    waypoints: [
      L.latLng(lat, lng),
      L.latLng(41.65607532412229, -0.9974982185181926)
    ],
    language: 'es'
  }).addTo(map);
}

/*_________ Contacto_________*/

const formulario = document.getElementById("formulario")
const nombre = document.getElementById("nombre")
const apellido = document.getElementById("apellido")
const telefono = document.getElementById("telefono")
const correo = document.getElementById("correo")

let valida ={
    nombre: false,
    apellido: false,
    telefono: false,
    correo: false
}

nombre.addEventListener("blur", ()=>{  
    let name_re = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ ]{3,40}$/

    if(nombre.value == "" || nombre.value == null){
        valida.nombre = false
        setErrorFor(nombre, "El nombre esta en blanco.")
    }else{
        if(!name_re.exec(nombre.value)){
            valida.nombre = false
            setErrorFor(nombre, "El nombre a de tener de 3 a 40 letras y no tener numeros.")
        }else{
            valida.nombre = true
            setSuccessFor(nombre)
        }
    }
})
apellido.addEventListener("blur", ()=>{  
    let apellido_re = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ ]{4,60}$/

    if(apellido.value == "" || apellido.value == null){
        valida.apellido = false
        setErrorFor(apellido, "Los apellidos estan en blanco.")
    }else{
        if(!apellido_re.exec(apellido.value)){
            valida.apellido = false
            setErrorFor(apellido, "Los apellidos deben tener de 4 a 60 letras y no tener numeros.")
        }else{
            valida.apellido = true
            setSuccessFor(apellido)
        }
    }
})
telefono.addEventListener("blur", ()=>{
    let telefono_re = /^\d{9}$/

    if(telefono.value == "" || telefono.value == null){
        valida.telefono = false
        setErrorFor(telefono, "El telefono esta en blanco.")
    }else{
        if(!telefono_re.exec(telefono.value)){
            valida.telefono = false
            setErrorFor(telefono, "El telefono a de tener 9 dijitos")
        }else{
            valida.telefono = true
            setSuccessFor(telefono)
        }
    }
})
correo.addEventListener("blur", ()=>{  
    let correo_re = /^[^\s@]+@[^\s@]+\.[A-Za-z]{3}$/

    if(correo.value == "" || correo.value == null){
        valida.correo = false
        setErrorFor(correo, "El correo esta en blanco.")
    }else{
        if(!correo_re.exec(correo.value)){
            valida.correo = false
            setErrorFor(correo, "El correo debe ser xxxxxx@xxxxx.xxx")
        }else{
            valida.correo = true
            setSuccessFor(correo)
        }
    }
})

formulario.addEventListener("submit", (e)=>{
    e.preventDefault() 
    let errorV = false

    for(const property in valida){
        if(valida[property] == false){
            errorV = true
        }
    }
    if(!errorV){
        formulario.reset();
    }
})

function setErrorFor(input, mensaje){
  const formControl = input.parentElement;
  const small = formControl.querySelector("small")
  formControl.classList.remove("success")
  formControl.classList.add("error")
  if(small){
    small.innerText = mensaje;
    small.classList.remove("d-none")
  }
}

function setSuccessFor(input){
  const formControl = input.parentElement
  const small = formControl.querySelector("small")
  formControl.classList.remove("error")
  formControl.classList.add("success")
  if(small){
    small.classList.add("d-none")
  }
}
