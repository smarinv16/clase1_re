type props ={
    value: string;
    label: string
};

function ImputText ({ value, label }: props){
    return(

        <div> 
            <label>{label}</label>
            <input type ="text" defaultValue={value}/>
        </div>
    );   
}

export default ImputText