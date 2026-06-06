document.getElementById('mostrarAlquiler').addEventListener('click', ()=>{
    let archivo='./json/alquiler.json';
    fetch (archivo)
        .then((resp)=>{
            return resp.json();
        })
        .then((datos)=>{
            console.log(datos)
            
            let div=document.getElementById('contenedor');
            div.innerHTML = '';
            datos.forEach(alqu => {
                let li =document.createElement('li');
                li.textContent=`${alqu.numeroDeAlquiler} ${alqu.fechaDeSolicitud} ${alqu.fechaDeSalida} ${alqu.fechaDeDevolucion} ${alqu.codigoDelCliente} ${alqu.codigoDeEmpleado} ${alqu.codigoDeDisfraz} ${alqu.cantidad} ${alqu.totalDeAlquiler}`
                div.appendChild(li);
                
            })
            
        })
        .catch((e)=>{
            console.log(`error ${e}`)
        })
});

document.getElementById('mostrarClientes').addEventListener('click', ()=>{
    let archivo='./json/clientes.json';
    fetch (archivo)
        .then((resp)=>{
            return resp.json();
        })
        .then((datos)=>{
            console.log(datos)
            
            let div=document.getElementById('contenedor');
            div.innerHTML = '';
            datos.forEach(Clie => {
                let li =document.createElement('li');
                li.textContent=`${Clie.codigoCliente} ${Clie.dni} ${Clie.nombres} ${Clie.apellidos} ${Clie.direccion} ${Clie.telefono}`
                div.appendChild(li);
                
            })
            
        })
        .catch((e)=>{
            console.log(`error ${e}`)
        })
});

document.getElementById('mostrarDisfraz').addEventListener('click', ()=>{
    let archivo='./json/disfraz.json';
    fetch (archivo)
        .then((resp)=>{
            return resp.json();
        })
        .then((datos)=>{
            console.log(datos)
            
            let div=document.getElementById('contenedor');
            div.innerHTML = '';
            datos.forEach(dis => {
                let li =document.createElement('li');
                li.textContent=`${dis.codigoDisfraz} ${dis.nombreDisfraz} ${dis.numPiezas} ${dis.categoria.codigoCategoria} ${dis.categoria.descripcion}`
                div.appendChild(li);
                
            })
            
        })
        .catch((e)=>{
            console.log(`error ${e}`)
        })
});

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
