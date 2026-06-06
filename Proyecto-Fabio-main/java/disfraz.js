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
