import express from 'express';
import cors from 'cors';
import clientRoute from './routes/clientRoute.js'

const app = express();
const PORT = 5000;

// Middleware
app.use(cors()); 
app.use(express.json()); 
app.use(express.urlencoded({ extended: true })); 

// Routes
app.use('/api', clientRoute)

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
