const express = require('express'); 
const controller = require('../controllers/likes.controller');

const router = express.Router();

router.post('/:postId', controller.curtir );

module.exports = router;