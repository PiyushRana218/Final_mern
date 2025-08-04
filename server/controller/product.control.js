const { Product } = require("../model/product.model")

const store = async (req,res)=>{
    try {
        // const {b_name,b_price,b_category} = req.body //getting data through frontend e.g.{...register('b_name')}
        // await Product.create({b_categorys:b_category,b_name,b_price}) //set those b_category value in b_categorys(schema/feild in mongodb)key
        const {b_name,b_price,b_category} = req.body 
        const result = await Product.findOne({b_name})
        if(result){
            return res.json({
                 success : false,
                 message : "product already exist"
            })
        }else{
         await Product.create({b_category,b_name,b_price})
         .then(()=>res.json({
            success : true,
            message : "product inserted"
         }))
         .catch((err)=>console.log(err))
        }   
    } catch (error) {
        console.log('error',error)
    }
}

const index = async (req,res)=>{
    await Product.find()
    .then((result)=>res.json({
        success : true,
        records : result
    }))
    .catch((err)=>console.log(err))
}

const trash = async(req,res)=>{
    try {
        const {id} = req.params
        await Product.findByIdAndDelete(id)
        .then(()=>res.json({
            success : true,
            message : "data deleted"
        }))
        .catch((err)=>console.log(err))
    } catch (error) {
       console.log('err',error) 
    }
}

const update = async(req,res)=>{
    try {
        const {id} = req.params
        const {b_name,b_price,b_category} = req.body
        await Product.findByIdAndUpdate(id,{b_name,b_price,b_category})
         .then(()=>res.json({
             success : true,
             message : "product updated"
         }))
         .catch((err)=>console.log(err))
    } catch (error) {
        
    }
}

const singleData = async(req,res)=>{
    try {
        const {id} = req.params
        await Product.findById(id)
         .then((result)=>res.json({
              success : true,
              message : result
          }))
         .catch((err)=>console.log(err))
    } catch (error) {
        console.log('err',error)
    }
}

// const dataExist = async(req,res)=>{
//     const {b_name} = req.body
//     await Product.findOne({b_name})
//     .then(()=>res.json({
//         success : false,
//         message : "data already exist"
//     }))
//     .catch((err)=>console.log(err))
// }

module.exports = {store,index,trash,update,singleData}