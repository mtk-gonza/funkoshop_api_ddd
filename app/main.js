import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import cors from 'cors';

import settings from './config/settings.js';
import categoryRouter from './modules/category/routes/category_router.js';
import licenceRouter from './modules/licence/routes/licence_router.js';
import productRouter from './modules/product/routes/product_router.js';
import specificationRouter from './modules/specification/routes/specification_router.js';
import roleRouter from './modules/role/routes/role_router.js';
import userRouter from './modules/user/routes/user_router.js';

import { createTables } from './config/database.js';

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

//Settings
app.set('port', settings.PORT);
app.use('/uploads', express.static(path.join(__dirname, settings.UPLOADS_DIR)));

//Middlewares
app.use(express.urlencoded({extended: false}));
app.use(express.json());
app.use(cors());

//Routes
app.use('/api/categories', categoryRouter);
app.use('/api/licences', licenceRouter);
app.use('/api/products', productRouter);
app.use('/api/specifications', specificationRouter);
app.use('/api/roles', roleRouter);
app.use('/api/users', userRouter);

const main = () => {
	app.listen(app.get('port'), async () => {
		await createTables();
		console.log(`Server running http://${settings.HOST}:${settings.PORT}`);
	});  
};

main();