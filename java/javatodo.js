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
                li.textContent = `-Nº Alquiler: ${alqu.numeroDeAlquiler}\n-Solicitud: ${alqu.fechaDeSolicitud}\n-Salida: ${alqu.fechaDeSalida}\n-Devolución: ${alqu.fechaDeDevolucion}\n-Cliente: ${alqu.codigoDelCliente}\n-Empleado: ${alqu.codigoDeEmpleado}\n-Disfraz: ${alqu.detalles.codigoDeDisfraz}\n -Cantidad: ${alqu.detalles.cantidad}\n -Total: ${alqu.totalDeAlquiler}`;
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
let Alquilerespend = [];
document.getElementById('btnAlquilar').addEventListener('click', () => {

    const nombre = document.getElementById('txtnomb').value.trim();
    const apellido = document.getElementById('txtmat').value.trim();
    const dni = document.getElementById('txtdni').value.trim();
    const direccion = document.getElementById('txtDir').value.trim();
    const telefono = document.getElementById('txttel').value.trim();
    const disfraz = document.getElementById('txtdisfraz').value;
    const Falquiler = document.getElementById('txtfecha').value;
    const Fsalida = document.getElementById('txtfechasalida').value;
    const cantidad = parseInt(document.getElementById('txtcantidad').value);

    
    if (!nombre || !apellido || !dni || !direccion || !telefono || !disfraz || !Falquiler || !Fsalida) {
        alert('Todos los campos son obligatorios.');
        return;
    }

    
    const nuevoAlquiler = {
    nombre: nombre,
    apellido: apellido,
    DNI: dni,                        
    direccion: direccion,
    telefono: telefono,
    disfraz: disfraz,                
    fechaDeAlquiler: Falquiler,     
    fechaDeSalida: Fsalida,
    cantidad: cantidad
};


    Alquilerespend.push(nuevoAlquiler);

    
    document.getElementById('txtnomb').value = '';
    document.getElementById('txtmat').value = '';
    document.getElementById('txtdni').value = '';
    document.getElementById('txtDir').value = '';
    document.getElementById('txttel').value = '';
    document.getElementById('txtdisfraz').value = '';
    document.getElementById('txtfecha').value = '';
    document.getElementById('txtfechasalida').value = '';
    document.getElementById('txtcantidad').value = '1';

    alert('Alquiler agregado correctamente.');
});

document.getElementById('btnMostrar').addEventListener('click',()=> {
    let div =document.getElementById('alquileresPendientes');
    let tabla =document.createElement('Table');
    let thead =document.createElement('thead');
    let tbody =document.createElement('tbody');
    let filatitulo =document.createElement('tr');

    let thnombre =document.createElement('th');
    thnombre.textContent ='Nombre';

    let thapellido =document.createElement('th');
    thapellido.textContent ='Apellido';

    let thDNI =document.createElement('th');
    thDNI.textContent ='DNI';

    let thdireccion =document.createElement('th');
    thdireccion.textContent ='Dirección';

    let thtelefono =document.createElement('th');
    thtelefono.textContent ='Teléfono';

    let thdisfraz =document.createElement('th');
    thdisfraz.textContent ='Disfraz';

    let thfecha =document.createElement('th');
    thfecha.textContent ='Fecha de Alquiler';

    let thfechaSalida =document.createElement('th');
    thfechaSalida.textContent ='Fecha de Salida';   

    let thcantidad =document.createElement('th');
    thcantidad.textContent ='Cantidad';

    filatitulo.appendChild(thnombre);
    filatitulo.appendChild(thapellido);
    filatitulo.appendChild(thDNI);
    filatitulo.appendChild(thdireccion);
    filatitulo.appendChild(thtelefono);
    filatitulo.appendChild(thdisfraz);
    filatitulo.appendChild(thfecha);
    filatitulo.appendChild(thfechaSalida);
    filatitulo.appendChild(thcantidad);

    thead.appendChild(filatitulo);
    tabla.appendChild(thead);

    Alquilerespend.forEach (alqi =>{
        let filaDetalle =document.createElement('p');
        let tdnombre = document.createElement('th');
        let tdapellido = document.createElement('th');
        let tdDNI = document.createElement('th');
        let tddireccion = document.createElement('th');
        let tdtelefono = document.createElement('th');
        let tddisfraz = document.createElement('th');
        let tdfecha = document.createElement('th');
        let tdfechaSalida = document.createElement('th');
        let tdcantidad = document.createElement('th');

        tdnombre.textContent=alqi.nombre;
        tdapellido.textContent=alqi.apellido;
        tdDNI.textContent=alqi.DNI;
        tddireccion.textContent=alqi.direccion;
        tdtelefono.textContent=alqi.telefono;
        tddisfraz.textContent=alqi.disfraz;
        tdfecha.textContent=alqi.fechaDeAlquiler;
        tdfechaSalida.textContent=alqi.fechaDeSalida;
        tdcantidad.textContent=alqi.cantidad;

        filaDetalle.appendChild(tdnombre);
        filaDetalle.appendChild(tdapellido);
        filaDetalle.appendChild(tdDNI);
        filaDetalle.appendChild(tddireccion);
        filaDetalle.appendChild(tdtelefono);
        filaDetalle.appendChild(tddisfraz);
        filaDetalle.appendChild(tdfecha);
        filaDetalle.appendChild(tdfechaSalida);
        filaDetalle.appendChild(tdcantidad);

        tbody.appendChild(filaDetalle);
        tabla.appendChild(tbody);
        
    })
    div.appendChild(tabla);
});