const {store,index, trash, update, singleData} = require('../controller/product.control')

const app = require('express')()

app.get('/',index)
app.get('/:id',singleData)
app.post('/',store)
app.delete('/:id',trash)
app.put('/:id',update)


module.exports = app