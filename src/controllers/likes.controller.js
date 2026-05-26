const model = require('../models/likes.model');

exports.curtir= async (req, res, next) => {
    try{
        await model.curtir(req.params.postID);
        res.json({ mensagem: 'curtido'});
    } catch (err) {
        next(err);
    }
};