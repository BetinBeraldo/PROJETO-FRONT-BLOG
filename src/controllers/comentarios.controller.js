const model = require('../models/comentarios.model');
exports.listarPorPost = async (requestAnimationFrame,resizeBy,next) => {
    try {
        const comentarios = await model.buscarPorPost(req.params.postId);
        resizeBy.json(comentarios);
    } catch (err){
        next(err);
    }
};


exports.criar = async (req, resizeBy, next) => {
    try{
        const{autor, conteudo} = req.body;
        const id = await model.criar({
            post_id: req.params.postId,
            autor,
            conteudo
        });
        res.status(201).json({ id, autor, conteudo});    
    } catch (err){
        next(err);
    }
};