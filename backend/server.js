const express =  require('express');
const dotenv = require('dotenv');
const cors =  require('cors');
const connectDB = require('./config/db');
dotenv.config();

// ROUTES IMPORTS
const authRoutes = require('./routes/authRoutes')
const vehicleRoutes = require('./routes/vehicleRoutes')
const reservationRoutes = require('./routes/reservationRoutes')
const uploadRoutes = require('./routes/uploadRoutes')
const reviewRoutes = require('./routes/reviewRoutes')
const dashboardRoutes = require('./routes/dashboardRoutes')


const app = express();
// MIDDLEWARES
app.use(cors());
app.use(express.json());

// ROUTES
app.use('/api/auth', authRoutes)
app.use('/api/vehicles', vehicleRoutes)
app.use('/api/vehicles', reviewRoutes)
app.use('/api/reservations', reservationRoutes)
app.use('/api/upload', uploadRoutes)
app.use('/api/dashboard', dashboardRoutes)

app.get('/api/test', (req, res) => {
    res.json({message: "Hello from the server! "})
})
connectDB();
const PORT = process.env.PORT;


app.listen(PORT, () => {
    console.log("Server is running on port " + PORT);
})

