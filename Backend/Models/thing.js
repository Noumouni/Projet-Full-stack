const mongoose = require('mongoose'); //Importation de mongoose pour crééer un shema de donnée
const thingSchema = mongoose.Schema({ // Creation de shema de donnée//l'equivlent d'une table en mysql, 
    title: { type: String, required: true},
    description: { type: String, required: true },
  imageUrl: { type: String, required: true },
  userId: { type: String, required: true },
  price: { type: Number, required: true },
}

)

module.exports= mongoose.model('thing', thingSchema)