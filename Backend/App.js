const express = require('express'); //on commence par importer express
const mongoose = require('mongoose') //Connexion de notre base de donnée a notre API
const app = express(); //notre Application
app.use(express.json()) //l'equivalent de body parser , ce middleware intercepte toute les requete qui ont un content type (json)   , ca nous donne accès au corps de la requete 
const Thing = require('./Models/thing')



mongoose.connect('mongodb+srv://Noumouni__User5:Traore2002@cluster0.9mukb64.mongodb.net/?appName=Cluster0'
  )
  .then(()=>console.log('Connexion à MongoDB réussie !'))
  .catch((err)=>console.log('Connexion à MongoDB échouée !' , err.message))


app.use((req,res,next)=>{
    res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content, Accept, Content-Type, Authorization');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH, OPTIONS');
  next();
}
)
// À Partir d'ici nous sommes entrain de créer une API Avec les methode http 
app.post('/api/stuff',(req,res,next)=>{
    delete req.body._id   //Suppression du faux id envoyer envoyer par le front-end, 
    const thing= new Thing({
      ...req.body //L'opérateur spread ... est utilisé pour faire une copie de tous les éléments de req.body .
    });
    thing.save()// Enregistrement des  things dans la base de données , les données envoyer par le user, cette methode renvoie une promise 
    .then(()=> res.status(201).json({message:'Objet enregistré !'}))// dans notre bloc then() , nous renverrons une réponse de réussite avec un code 201 de réussite.
    .catch(error=> res.status(400).json({error}));//Dans notre bloc catch() , nous renverrons une réponse avec l'erreur générée par Mongoose ainsi qu'un code d'erreur 400.
    })
app.put('/Aapi/stuff/:id',(req,res,next) =>{
  Thing.updateOne({_id: req.params.id},{...req.body ,_id: req.params.id})
  .then(()=>res.status(200).json({message:'Objet modifié !'}))
  .catch(error =>res.status(400).json({error}));
})

app.delete('/Aapi/stuff/:id',(req,res,next) =>{
  Thing.deleteOne({_id: req.params.id})
  .then(()=>res.status(200).json({message:'Objet modifié !'}))
  .catch(error =>res.status(400).json({error}));
})

app.get('/api/stuff/:id',(req,res,next)=>{
  Thing.findOne({_id: req.params.id})
  .then(thing =>res.status(200).json(thing) )
  .catch(error => res.status(400).json({error}));
}
)

app.get('/api/stuff',(req, res, next) =>{  //Dans ce middleware Dans ce middleware, nous créons un groupe d'articles avec le schéma de données spécifique requis par le front-end. Nous envoyons ensuite ces articles sous la forme de données JSON, avec un code 200 pour une demande réussie.
  Thing.find()//REcuperation de liste des THings enregistrer dans la BD avec ma methode find, renvoyer un tableau conteant nod t dans notre bd 
  .then(things =>res.status(200).json(things))
  .catch(error => res.status(400).json({error}))
})

module.exports = app;//exporter l'application pour qu'on puisse l'utiliser dans d'autres fichiers , notamment notre server node 