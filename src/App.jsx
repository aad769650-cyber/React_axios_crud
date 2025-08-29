// import { useEffect, useState } from "react";
import { apiData, deleteData, postData, updateData } from "./api/apiData";
import { useEffect, useState } from "react"
import "./App.css"
// import "./api/Pages/style.css"
import { Card } from "./api/Pages/Card"
const App=()=>{

// const [api,apiValue]=useState([{title:"hello how are you",body: "hi i am demo api value and i am only work until network connects"},{title:"hello how are you",body: "hi i am demo api value and i am only work until network connects"},{title:"hello how are you",body: "hi i am demo api value and i am only work until network connects"},{title:"hello how are you",body: "hi i am demo api value and i am only work until network connects"},{title:"hello how are you",body: "hi i am demo api value and i am only work until network connects"},{title:"hello how are you",body: "hi i am demo api value and i am only work until network connects"}])
const [api,setApi]=useState([])
const [edit,setEdit]=useState(false)
const [id,setID]=useState(null)
const [update,setUpdate]=useState({})
const [formData,setFormData]=useState({
  title:"",
  body:"",
})
const getData=async()=>{
const response=await apiData()
  
  setApi(response.data)
}
//  console.log(api);


useEffect(()=>{
  {
    update&&setFormData({title:update.title,body:update.body})
  }
},[update])



  useEffect(()=>{
   
    
   
    getData();
    //  console.log(api);
  },[])


const deleteValue=async(id)=>{
try {
  const deleted=await deleteData(id);
// console.log(deleted.data,"Deleted");
  const updated=api.filter((curr)=>{return curr.id!==id});
  // console.log(updated);
  setApi(updated)
  
} catch (error) {
  console.log(error);
  
}
}


const handleInputChange=(e)=>{
  const name=e.target.name;
  const value=e.target.value;

  console.log(name,value,formData);


  setFormData((prev)=>{
    return{...prev,[name]:value}})
  

}


const editData=(Data)=>{



console.log("Edited",formData.title);

setUpdate({title:formData.title,body:formData.body})

setID(Data.id)



// setFormData(()=>{
  

// console.log(edit);

//   return {edit};
// })






// console.log(update);

setFormData({title:Data.title,body:Data.body})

}












const addPost=async()=>{
const response=await postData(formData)

// console.log(response);
setApi([...api,response.data])
}



const updatePost=async()=>{

  console.log(update);
  
const response=await updateData(id,formData)
setApi((prev)=>{
  return prev.map((curr)=>{
    return (curr.id===id?response.data:curr)
  })
})
console.log(response.data,"upREs");

}







const handleSubmit=(e)=>{
  e.preventDefault();
 if (formData.title==""||formData.body=="") {
  alert("Please fill required fields")
 }
 else{


if (e.nativeEvent.submitter.value=="Add") {
  addPost()

   console.log(formData);
  setFormData({
      title:"",
  body:"",
})
  }
  else{
    console.log("This is Edit Button");
    updatePost()



    setFormData({
      title:"",
  body:"",
})
setUpdate({})
  }
  
 }
}


const isEmpty=Object.keys(update).length==0;


console.log("Empty",isEmpty);


console.log(update,"updated");








  return(
    <>   
    
    
    
    <form action="" onSubmit={handleSubmit}>
      <h1>Hello I am Future Full Stack App</h1>
<div className="input">
    <input type="text" placeholder="Add Title..." name="title" value={formData.title} onChange={handleInputChange}/>
    <input type="text" placeholder="Add post..."name="body" value={formData.body} onChange={handleInputChange}/>
    <button className="addBtn" value={isEmpty==true?"Add":"Edit"}>{isEmpty==true?"Add":"Edit"}</button>
</div>
    </form>
    
    <ul className="Card-Ul">
      
      
      {
api.map((curr,idx)=>{

  return(
    <Card Data={curr} key={curr.id} deleteData={deleteValue} idx={idx} editData={editData} edit={edit} setEdit={setEdit}></Card>
  )

})



}


</ul>
 
    </>

  )
}

export default App;