import axios from "axios"


const api=axios.create({
    baseURL:`https://jsonplaceholder.typicode.com`
})

export const  apiData=()=>{

const res=api.get("/posts")
// console.log(res);

return res;



}


export const deleteData=(id)=>{
    // console.log(id);
    
  
     const res=api.delete(`/posts/${id}`)
    // console.log(res);
 
  return res;
 
  
}

export const postData=(post)=>{
    // console.log(id);
    
  
     const res=api.post(`/posts`,post)
    // console.log(res);
 
  return res;
 
  
}

export const updateData=(id,post)=>{
    console.log(id,post,"posssst");
    
  
     const res=api.put(`/posts/${id}`,post)
    // console.log(res);
 
  return res;
 
  
}