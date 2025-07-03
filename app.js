const express = require('express');
const app = express();
const sequelize = require('./config/config');

const cors = require('cors');
app.use(cors());


app.use(express.json());

app.use('/clubess', require('./routes/clubes'));
app.use('/associados', require('./routes/associados'));
app.use('/atividades', require('./routes/atividades'));
app.use('/associacaoClubes', require('./routes/associacaoClubes'));
app.use('/participacao', require('./routes/participacao'));
app.use('/participacaoAtividades', require('./routes/participacaoAtividades'));



sequelize.sync().then(() => {
    console.log("Database synced");
}).catch(error => console.log("Error syncing database:", error));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});