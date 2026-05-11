let tareas=["Tarea 1", "Tarea 2"];//Arreglo que tendrá la lista de tareas
let listaTareas=document.getElementById("listaTareas");
//console.log(listaTareas);
listarTareas(tareas);

function listarTareas(t){
    listaTareas.innerHTML="";
    t.forEach(tarea => {
        li=document.createElement("li");
        li.textContent=tarea;
        listaTareas.appendChild(li);
        li.className="list-group-item";
    });
}

let btnAgregar = document.getElementById("btnAgregar");
btnAgregar.addEventListener("click", agregarTarea);
function agregarTarea(){
    let tarea = document.getElementById("txtTarea").value;
    tareas.push(tarea);
    listarTareas(tareas);
}

let btnBuscar = document.getElementById("btnBuscar");
btnBuscar.addEventListener("click", buscarTarea);

function buscarTarea(){
    let tareaBuscada = document.getElementById("txtTarea").value;
    if (tareaBuscada == ""){
        listaTareas(tareas);
    } else {
        tareasEncontradas = tareas.filter((tarea) => tarea == tareaBuscada);
        if (tareasEncontradas.length > 0) {
            listarTareas(tareasEncontradas);
        } else {
            Swal.fire({
                icon: "error",
                title: "Oops...",
                text: "No se encontraron tareas!",
                footer: "",
            });
        }
    }
}

let modalEditar = new bootstrap.Modal(document.getElementById("modalEditar"));
let btnEditar = document.getElementById("btnEditar");
btnEditar.addEventListener("click", buscarTareaEditar);
let i = 0;

function buscarTareaEditar(){
    let tarea_Buscada = document.getElementById("tarea").value;
    i = tareas.findIndex((tarea) => tarea == tarea_Buscada);
    if (i == -1){
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "No se encontró tarea para editar, Ingrese una existente!",
            footer: "",
        });
    } else {
        let tituloModal = document.getElementById("modalEditarLabel");
        tituloModal.textContent = "Editando" + tareas[i];
        modalEditar.show();
    }
}