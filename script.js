import { initializeApp } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  query,
  orderBy
} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCfq8cRyUrQlanzrBk8ITtfxPpfL5Tw4dI",
  authDomain: "filasfast-5f91b.firebaseapp.com",
  projectId: "filasfast-5f91b",
  storageBucket: "filasfast-5f91b.firebasestorage.app",
  messagingSenderId: "570916079259",
  appId: "1:570916079259:web:1fd348a1c791d99e67283e"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const btnTurno = document.getElementById("btnTurno");
const nombre = document.getElementById("nombre");
const mensaje = document.getElementById("mensaje");
const listaTurnos = document.getElementById("listaTurnos");

async function cargarTurnos() {
  listaTurnos.innerHTML = "";

  const q = query(

        collection(db, "turnos"),

        orderBy("numeroTurno", "asc")

    );

    const consulta = await getDocs(q); 
  consulta.forEach((doc) => {
    const dato = doc.data();

    const li = document.createElement("li");
    li.textContent = dato.turno + " - " + dato.nombre;

    listaTurnos.appendChild(li);
  });
}
btnTurno.addEventListener("click", async () => {

  if (nombre.value.trim() === "") {
    alert("Escribe tu nombre");
    return;
  }

  const consulta = await getDocs(collection(db, "turnos"));
  const numeroTurno = consulta.size + 1;

  await addDoc(collection(db, "turnos"), {
    nombre: nombre.value, 
    turno: "T" + numeroTurno
    numeroTurno: numeroTurno
  });

  mensaje.textContent = "Tu turno es: T" + numeroTurno;
// Generar QR
document.getElementById("qrcode").innerHTML = "";

new QRCode(document.getElementById("qrcode"), {

    text: "Tu turno es: T" + numeroTurno,

    width: 150,

    height: 150
    });
  nombre.value = "";

  cargarTurnos();
}); 

cargarTurnos();
