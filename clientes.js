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
