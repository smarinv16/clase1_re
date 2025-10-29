type TarjetaProps = {
    titulo: string;
    descripcion: string;
}

function Tarjeta({titulo, descripcion}: TarjetaProps){
    return(
        <div style={{border: '1px solid white', padding: '10px', borderRadius:'5px'}}>
            <h2>{titulo}</h2>
            <p>{descripcion}</p>
        </div>
    );
}

export default Tarjeta;