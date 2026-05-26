const express = require('express');
const cors = require('cors');
require('dotenv').config();

const postsRoutes = require('./routes/posts.routes');
const errorMiddleware = require('./middlewares/error.middleware');
const comentariosRoutes = require('./routes/comentarios.routes');
const likesRoutes = require('./routes/likes.routes')

const app = express();

app.use(cors());
app.use(express.json());

app.use('/posts', postsRoutes);
app.use('/likes', likesRoutes)
app.use('/comentarios', comentariosRoutes)
app.use(errorMiddleware);

module.exports = app;
