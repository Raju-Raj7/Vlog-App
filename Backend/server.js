import express from 'express';
import 'dotenv/config';
import cors from 'cors';
import connectDB from './configs/db.js';
import adminRouter from './routes/adminRoutes.js';
import blogRoutes from './routes/blogRoutes.js';

const app = express();
await connectDB();

//middlewares
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Debug middleware to check request body
app.use((req, res, next) => {
  next();
});

//routes
app.get('/', (req, res) => {
  res.send('API is running...');
});

app.use('/api/admin', adminRouter);

app.use('/api/blog', blogRoutes); 

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

export default app;
