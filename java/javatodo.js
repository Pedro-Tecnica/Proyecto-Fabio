document.getElementById('mostrarAlquiler').addEventListener('click', ()=>{
    let archivo='json/alquiler.json';
    fetch (archivo)
        .then((resp)=>{
            return resp.json();
        })
        .then((datos)=>{
            console.log(datos)
            
            let div=document.getElementById('contenedor');
            div.innerHTML = '';
            let tit=document.createElement('h2');
            tit.textContent=`Lista de Alquileres`;
            div.appendChild(tit);
            datos.forEach(alqu => {
                let li =document.createElement('li');
                li.textContent = `Nº Alquiler: ${alqu.numeroDeAlquiler}\nSolicitud: ${alqu.fechaDeSolicitud}\nSalida: ${alqu.fechaDeSalida}\nDevolución: ${alqu.fechaDeDevolucion}\nCliente: ${alqu.codigoDelCliente}\nEmpleado: ${alqu.codigoDeEmpleado}\nDisfraz: ${alqu.codigoDeDisfraz}\nCantidad: ${alqu.cantidad}\nTotal: ${alqu.totalDeAlquiler}`;
                div.appendChild(li);
                
            })
            
        })
        .catch((e)=>{
            console.log(`error ${e}`)
        })
});

document.getElementById('mostrarClientes').addEventListener('click', ()=>{
    let archivo='json/clientes.json';
    fetch (archivo)
        .then((resp)=>{
            return resp.json();
        })
        .then((datos)=>{
            console.log(datos)
            
            let div=document.getElementById('contenedor');
            div.innerHTML = '';
            let tit=document.createElement('h2');
            tit.textContent=`Lista de Clientes`
            div.appendChild(tit);
            datos.forEach(Clie => {
                let li =document.createElement('li');
                li.textContent = `Código: ${Clie.codigoCliente}\nDNI: ${Clie.dni}\nNombre: ${Clie.nombres}\nApellido: ${Clie.apellidos}\nDirección: ${Clie.direccion}\nTeléfono: ${Clie.telefono}`;
                div.appendChild(li);
                
            })
            
        })
        .catch((e)=>{
            console.log(`error ${e}`)
        })
});

document.getElementById('mostrarDisfraz').addEventListener('click', ()=>{
    let archivo='json/disfraz.json';
    fetch (archivo)
        .then((resp)=>{
            return resp.json();
        })
        .then((datos)=>{
            console.log(datos)
            
            let div=document.getElementById('contenedor');
            div.innerHTML = '';
            let tit = document.createElement('h2');
            tit.textContent=`Lista De Disfraces`
            div.appendChild(tit);
            datos.forEach(dis => {
                let li =document.createElement('li');
                let img =document.createElement('img');
                img.src = dis.img;
                li.textContent = `Código: ${dis.codigoDisfraz}\nDisfraz: ${dis.nombreDisfraz}\nPiezas: ${dis.numPiezas}\nCategoría: ${dis.categoria.codigoCategoria}\nDescripción: ${dis.categoria.descripcion}`;
                div.appendChild(img);
                div.appendChild(li);

            })
            
        })
        .catch((e)=>{
            console.log(`error ${e}`)
        })
});

document.getElementById('mostrarEmpleados').addEventListener('click', ()=>{
    let archivo='json/empleados.json';
    fetch (archivo)
        .then((resp)=>{
            return resp.json();
        })
        .then((datos)=>{
            console.log(datos)
            
            let div=document.getElementById('contenedor');
            div.innerHTML = '';
            let tit = document.createElement('h2');
            tit.textContent=`Lista De Empleados`
            div.appendChild(tit);
            datos.forEach(empl => {
                let li1 =document.createElement('li');
                li1.textContent = `Código: ${empl.codigoDeEmpleado}\nNombre: ${empl.nombre}\nApellido: ${empl.apellido}\nDirección: ${empl.direccion}\nTeléfono: ${empl.telefono}`;
                div.appendChild(li1);
                
            })
            
        })
        .catch((e)=>{
            console.log(`error ${e}`)
        })
});
