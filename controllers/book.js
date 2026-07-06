const Book = require("../models/book");

exports.createBook = async(req, res) => {
    try {
        console.log(req.body);
        const bookObject = JSON.parse(req.body.book);
        const book = new Book({
          ...bookObject,
          userId: req.auth.userId,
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
        res.status(201).send({message: `Résultat pour ${title}`});
    } catch (e) {
        console.error(e);
        res.status(500).send();
    }
};

exports.updateBook = async(req, res) => {
    try {
        res.status(201).send({message: `La mise à jour de ${title} a bien été enregistrée`});
    } catch (e) {
        console.error(e);
        res.status(500).send();
    }
};

exports.deleteBook = async(req, res) => {
    try {
        res.status(201).send({message: `${title} a bien été supprimé`});
    } catch (e) {
        console.error(e);
        res.status(500).send();
    }
};

exports.rateBook = async(req, res) => {
    try {
        res.status(201).send({message: `Évaluez ${title}: `});
    } catch (e) {
        console.error(e);
        res.status(500).send();
    }
};

exports.bestRating = async(req, res) => {
    try {
        res.status(201).send({message: "Top 3 des évalutions"});
    } catch (e) {
        console.error(e);
        res.status(500).send();
    }
};






/*exports.createThing = (req, res, next) => {
    console.log(req.body)
    const thingObject = JSON.parse(req.body.thing);
    delete thingObject._id;
    delete thingObject._userId;
    const thing = new Thing({
      ...thingObject,
      userId: req.auth.userId,
      imageUrl: `${req.protocol}://${req.get("host")}/images/${req.file.filename}`
    });

    thing.save()
    .then(() => { res.status(201).json({message: "Objet enregistré"}) })
    .catch(error => { res.status(400).json({ error })});
};

exports.modifyThing = (req, res, next) => {
  const thingObject = req.file ? {
    ...JSON.parse(req.body.thing),
    imageUrl: `${req.protocol}://${req.get("host")}/images/${req.file.filename}`
  } : { ...req.body };

  delete thingObject._userId;
  Thing.findOne({_id: req.params.id})
  .then((thing) => {
    if(thing.userID != req.auth.userId){
      res.status(401).json({ message: "Non-autorisé" });
    } else{
      Thing.updateOne({_id: req.params.id}, {...thingObject, _id: req.params.id})
      .then(() => res.status(200).json({message: "Objet modifié"}))
      .catch(error => res.status(401).json({ error }));
    }
  })
  .catch((error) => {
    res.status(400).json({ error });
  });
};

exports.deleteThing = (req, res, next) => {
  Thing.findOne({_id: req.params.id})
  .then(thing => {
    if(thing.userId != req.auth.userId){
      res.status(401).json({ message: "Non-autorisé" });
    }
    else{
      const filename = thing.imageUrl.split("/image/")[1];
      fs.unlink(`image/${filename}`, () => {
        Thing.deleteOne({_id: req.params.id})
        .then(() => res.status(200).json({message: "Objet supprimé"}))
        .catch(error => res.status(401).json({error}));
      });
    }
  })
  .catch(error => {
    res.status(500).json({ error });
  });
};

exports.getOneThing = (req, res, next) => {
  Thing.findOne({_id: req.params.id})
  .then(thing => res.status(200).json(thing))
  .catch(error => res.status(404).json({error}));
};

exports.getAllThings = (req, res, next) => {
  Thing.find()
  .then(things => res.status(200).json(things))
  .catch(error => res.status(400).json({error}));
}
*/