import express from 'express';
import cors from 'cors';
import http from 'http';
import userRouter from './routes/users/route.js';
import { productRouter } from './routes/products/route.js';
import { historyRouter } from './routes/history/route.js';
import { searchRouter } from './routes/search/route.js';
import { uploadRouter } from './routes/upload/route.js';
import complaintsRouter  from './routes/complaints/route.js';
import { initDatabase } from './dbSQL/init.js';
import { errorMiddleware } from './middlewares/errors.js';
import { socketInitialization } from './socket/init.js';
import { PORT } from './config.js';
// import products from './products.json ' with {type:'json'};
// import { importProducts } from './dbSQL/models/products.js';

const app = express();
const server = http.createServer(app)
export const { sendAllAdminsComplaint, sendStatusChange, sendClientMessage, sendAdminsMessage } = socketInitialization(server)

app.use(express.json());
app.use(cors());
app.use('/uploads', express.static('uploads'))
app.use('/users', userRouter);
app.use('/products', productRouter);
app.use('/search', searchRouter);
app.use('/history', historyRouter);
app.use('/up', uploadRouter);
app.use('/complaints', complaintsRouter)
app.use(errorMiddleware);


server.listen(PORT, () => {
  initDatabase()
  // importProducts(products)
  console.log(`http://localhost:${PORT}`)
})
