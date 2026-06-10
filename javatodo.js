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
            let tit=document.createElement('h2');
            tit.textContent=`Lista de Alquileres`;
            div.appendChild(tit);
            datos.forEach(alqu => {
                let li =document.createElement('li');
                li.textContent=`Numero de Alquiler: ${alqu.numeroDeAlquiler} -Solicitado el: ${alqu.fechaDeSolicitud} -Sale el: ${alqu.fechaDeSalida} Se devuelve: ${alqu.fechaDeDevolucion} Codigo de Cliente: ${alqu.codigoDelCliente} Codigo del empleado: ${alqu.codigoDeEmpleado} Codigo Del Disfraz: ${alqu.codigoDeDisfraz} Cantidad: ${alqu.cantidad} Total Del Alquiler: ${alqu.totalDeAlquiler}`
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
            let tit=document.createElement('h2');
            tit.textContent=`Lista de Clientes`
            div.appendChild(tit);
            datos.forEach(Clie => {
                let li =document.createElement('li');
                li.textContent=`Codigo Del Cliente: ${Clie.codigoCliente} DNI: ${Clie.dni} Nombre: ${Clie.nombres} Apellido: ${Clie.apellidos} Direccion: ${Clie.direccion} Telefono: ${Clie.telefono}`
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
            let tit = document.createElement('h2');
            tit.textContent=`Lista De Disfraces`
            div.appendChild(tit);
            datos.forEach(dis => {
                let li =document.createElement('li');
                let img =document.createElement('img');
                img.src = dis.img;
                li.innerHTML=`-Codigo: ${dis.codigoDisfraz} -Disfraz: ${dis.nombreDisfraz} -Piezas: ${dis.numPiezas} -${dis.categoria.codigoCategoria} -Descripcion: ${dis.categoria.descripcion}`;
                div.appendChild(img);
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
            let tit = document.createElement('h2');
            tit.textContent=`Lista De Empleados`
            div.appendChild(tit);
            datos.forEach(empl => {
                let li1 =document.createElement('li');
                li1.textContent=`Codigo de Empleado: ${empl.codigoDeEmpleado} Nombre: ${empl.nombre} Apellido: ${empl.apellido} Direccion: ${empl.direccion} Telefono: ${empl.telefono}`
                div.appendChild(li1);
                
            })
            
        })
        .catch((e)=>{
            console.log(`error ${e}`)
        })
});
