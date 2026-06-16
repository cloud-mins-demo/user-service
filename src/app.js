const express = require('express');
const userRoutes = require('./routes/userRoutes');

const app = express();
app.use('/users', userRoutes);

app.listen(3000, () => console.log("User service running"));
