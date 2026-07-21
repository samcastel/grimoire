const sharp = require("sharp");

const resizeImage = async (req, res, next) => {
    try {
        if(!req.file){
            next()
        } else{
            const name = req.file.originalname.replace(/[\s//]/g, "_").split(".").slice(0, -1).join(".");
            req.file.filename = `${name}-${Date.now()}.webp`
            await sharp(req.file.buffer).resize({
                width: 800,
                withoutEnlargement: true
            }).toFormat("webp").toFile(`images/${req.file.filename}`)
            next()
        }
    } catch (error) {
        res.status(500).json({message: "Erreur lors de la compression de l'image"})
    }
}

module.exports = resizeImage;