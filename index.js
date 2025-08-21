import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import morgan from 'morgan';
import connectDB from './config/db.js';
import authRoutes from './routes/auth.routes.js';
import userRoutes from './routes/user.routes.js';
import businessRoutes from './routes/business.routes.js';
import qrRoutes from './routes/qr.routes.js';
import walletRoutes from './routes/wallet.routes.js';
import tripRoutes from './routes/trip.routes.js';

dotenv.config();
const app = express();

// DB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/business', businessRoutes);
app.use('/api/qr', qrRoutes);
app.use('/api/wallet', walletRoutes);
app.use('/api/trips', tripRoutes);

app.get('/', (_req, res) => {
  res.json({ status: 'ok', service: 'transport-api' });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
