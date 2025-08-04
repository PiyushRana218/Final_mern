import { useForm } from 'react-hook-form';
import axios from 'axios';
import { useEffect, useState } from 'react';
const Home = () =>{
    const {register,handleSubmit,reset}= useForm()

    const [products,setProduct]= useState([])
    const [id,setId] = useState(null)
    async function bookStore(data){
      if(id == null){
         await axios.post('http://localhost:5000/api/book/',data)
         .then((res)=>{
          console.log(res.data.message)
          reset()
          bookView()
         })
         .catch((err)=>console.log(err))
      }else{
        await axios.put(`http://localhost:5000/api/book/${id}`,data)
         .then((res)=>{
          console.log(res.data.message)
          reset({
            b_name:"",
            b_category:"",
            b_price:""
          })
          bookView()
         })
         .catch((err)=>console.log(err))
      }
    }

    async function bookView(){
        await axios.get('http://localhost:5000/api/book/')
        .then((res)=>setProduct(res.data.records))
    }

    async function trash(id){
       await axios.delete(`http://localhost:5000/api/book/${id}`)
       .then((res)=>{
        console.log(res.data.message)
        bookView()
       })
       .catch((err)=>console.log(err))
    }

    function update(id){
        setId(id)
        const oneData = products.find((product)=>{
            return product._id === id
        })
        reset(oneData)
    }

    useEffect(()=>{
        bookView()
    },[])

    return(
        <>
           <div className="col-lg-6 mx-auto shadow p-5">
            <form action="" method="post" onSubmit={handleSubmit(bookStore)} >
                <div className="mt-3">
                    <input type="text" {...register('b_name')} className="form-control" placeholder="Enter book name" />
                </div>
                <div className="mt-3">
                    <input type="number" {...register('b_price')} className="form-control" placeholder="Enter book price" />
                </div>
                <div className="mt-3">
                    <input type="text" {...register('b_category')} className="form-control" placeholder="Enter book Category" />
                </div>
                <div className="mt-3">
                    {
                        id == null
                        ?
                        <button className="btn btn-outline-success btn-hover">submit</button>
                        :
                        <button className="btn btn-outline-warning btn-hover">update</button>
                    }
                </div>
            </form>
           </div>
           <div className="col-lg-8 mx-auto mt-5">
            <table className='table table-striped table-hover table-success'>
                <thead className='table-dark'>
                    <tr>
                        <td>sr no</td>
                        <td>name</td>
                        <td>price</td>
                        <td>category</td>
                        <td>Action</td>
                    </tr>
                </thead>
                <tbody>
                   {
                    products && products.map((product,index)=>{
                        return( 
                            <tr key={product._id}>
                                <td>{index+1}</td>
                                <td>{product.b_name}</td>
                                <td>{product.b_price}</td>
                                <td>{product.b_category}</td>
                                <td>
                                    <button className='btn btn-outline-danger mx-3' onClick={()=>trash(product._id)}>delete</button>
                                    <button className='btn btn-outline-warning' onClick={()=>update(product._id)}>update</button>
                                </td>
                            </tr>  
                        )
                    })
                   }
                </tbody>
            </table>
           </div>
        </>
    )
}

export default Home