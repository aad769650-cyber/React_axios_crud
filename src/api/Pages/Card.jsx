import "../Pages/styles.css"
export const Card=(props,)=>{
    const {title,body,id}=props.Data;
    const {deleteData,idx,editData}=props
    
    const handleClick=(id)=>{
deleteData(id);
// console.log("Clicked");

    }

const handleEdit=(Data,id)=>{
editData(Data,id)

}









    return(
        <>
        


        <li className="card-container">
<div className="Id">{idx+1}</div>

<div className="Title">
Title:{title}
</div>

<div className="Body">
Body:{body}
</div>

<div className="btn">
    <button className="Edit" onClick={()=>{handleEdit(props.Data,id)}}>Edit</button>
<button className="Delete" onClick={()=>{handleClick(id)}}>Delete</button>


</div>

        </li>
        </>
    )
}