const book = require("../models/book");
const Book = require("../models/book");
const fs = require("fs");

exports.createBook = async(req, res) => {
    try {
        const bookObject = JSON.parse(req.body.book);
        if(!(Number.isInteger(bookObject.ratings[0].grade) && bookObject.ratings[0].grade > 0 && bookObject.ratings[0].grade <= 5)){
          return res.status(400).json({message: "Note incorrecte"});
        }
        const book = new Book({
          ...bookObject,
          userId: req.auth.userId,
          imageUrl: `${req.protocol}://${req.get("host")}/images/${req.file.filename}`,
          ratings: [
            {
              userId: req.auth.userId,
              grade: bookObject.ratings[0].grade,
            }
          ],
          averageRating: bookObject.ratings[0].grade
        });
        await book.save();
        res.status(201).send({message: `Le livre a bien été enregistré`});
    } catch (e) {
        console.error(e);
        res.status(500).send();
    }
};

exports.getAllBooks = async(req, res) => {
    try {
        const books = await Book.find();
        res.status(200).send(books);
    } catch (e) {
        console.error(e);
        res.status(500).send();
    }
};

exports.getOneBook = async(req, res) => {
    try {
        const book = await Book.findOne({_id: req.params.id});
        if(!book){
          return res.status(404).json({message: "Livre introuvable"});
        }
        res.status(200).send(book);
    } catch (e) {
        console.error(e);
        res.status(500).send();
    }
};

exports.updateBook = async(req, res) => {
    try {
        const bookObject = req.file ? {
        ...JSON.parse(req.body.book),
        imageUrl: `${req.protocol}://${req.get("host")}/images/${req.file.filename}`
        } : { ...req.body };
        const book = await Book.findById(req.params.id);
        if(!book){
          return res.status(404).json({message: "Livre introuvable"});
        }
        if(req.auth.userId !== book.userId.toString()){
          return res.status(403).json({message: "Non autorisé"});
        }
        if(!req.file){
          delete bookObject.imageUrl;
        }
        await Book.updateOne({_id: book._id}, {
          ...bookObject,
          userId: book.userId,
          averageRating: book.averageRating,
          ratings: book.ratings,
          _id: book._id
         });
        res.status(201).send({message: `La mise à jour de ${book.title} a bien été enregistrée`});
    } catch (e) {
        console.error(e);
        res.status(500).send();
    }
};

exports.deleteBook = async(req, res) => {
    try {
        const book = await Book.findOne({_id: req.params.id});
        if(!book){
          return res.status(404).json({message: "Livre introuvable"});
        }
        if(req.auth.userId !== book.userId.toString()){
          return res.status(403).json({message: "Non autorisé"});
        }
        fs.unlinkSync(book.imageUrl.replace(`${req.protocol}://${req.get("host")}/`, ""));
        await Book.deleteOne({_id: req.params.id});

        res.status(201).send({message: `${book.title} a bien été supprimé`});
    } catch (e) {
        console.error(e);
        res.status(500).send();
    }
};

exports.rateBook = async(req, res) => {
    try {
        const book = await Book.findOne({_id: req.params.id});
        if(!book){
          return res.status(404).json({message: "Livre introuvable"});
        }
        const userGrade = book.ratings.find((rating) => {
          if(rating.userId.toString() === req.auth.userId){
            return true;
          } else {return false}
        })
        if(userGrade){
          return res.status(403).json({message: "Vous avez déjà noté ce livre"})
        }
        if(!(Number.isInteger(req.body.rating) && req.body.rating > 0 && req.body.rating <= 5)){
          return res.status(400).json({message: "Note incorrecte"});
        }
        book.ratings.push({
          userId: req.auth.userId,
          grade: req.body.rating
        })
        book.averageRating = book.ratings.reduce((somme, rating) => somme + rating.grade, 0)/book.ratings.length;
        await book.save();
       
        res.status(201).send(book);
    } catch (e) {
        console.error(e);
        res.status(500).send();
    }
};

exports.bestRating = async(req, res) => {
    try {
        const books = await Book.find().sort({averageRating: -1}).limit(3);
        res.status(200).send(books);
    } catch (e) {
        console.error(e);
        res.status(500).send();
    }
};
