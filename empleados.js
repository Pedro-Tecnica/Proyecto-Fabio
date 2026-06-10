document.getElementById('mostrarEmpleados').addEventListener('click', ()=>{
    let archivo='./json/empleados.json';
    fetch (archivo)
        .then((resp)=>{
            return resp.json();
        })
        .then((datos)=>{
            console.log(datos)
            
            let div=document.getElementById('contenedor');
            div.innerHTML = '';
            datos.forEach(empl => {
                let li =document.createElement('li');
                li.textContent=`${empl.codigoDeEmpleado} ${empl.nombre} ${empl.apellido} ${empl.direccion} ${empl.telefono}`
                div.appendChild(li);
                
            })
            
        })
        .catch((e)=>{
            console.log(`error ${e}`)
        })
});
