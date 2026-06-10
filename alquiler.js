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
