import fs from 'fs';
import path from 'path';
import { ZodError } from 'zod';
import { ImageRepositoryImpl } from './../infrastructure/repository/image_repository_impl.js'
import { ImageUseCases } from './../use_cases/image_use_cases.js'
import { ImageCreateSchema, ImageResponseSchema } from './../schemas/image_schema.js';

const imageRepository = new ImageRepositoryImpl();
const imageUseCases = new ImageUseCases(imageRepository);

export const uploadImage = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ success: false, detail: 'No file uploaded' });
        }

        // 1️⃣ parseo inicial de los datos con Zod
        const data = ImageCreateSchema.parse(req.body);

        // 2️⃣ Construir la ruta dinámica
        let baseDir = path.join('uploads', 'images', data.licence_name);

        if (data.entity_type === 'product') {
            baseDir = path.join(baseDir, data.category_name, data.product_name);
        } else if (data.entity_type === 'licence') {
            baseDir = path.join(baseDir, 'licence');
        }

        // Crear carpetas si no existen
        fs.mkdirSync(baseDir, { recursive: true });

        // 3️⃣ Generar nombre del archivo
        const ext = path.extname(req.file.originalname) || '.webp';
        const fileName = data.entity_type === 'product'
            ? `${data.product_name}_${Date.now()}${ext}`
            : `${data.licence_name}_logo${ext}`;

        const filePath = path.join(baseDir, fileName);

        // 4️⃣ Mover/renombrar el archivo subido a la ruta deseada
        fs.renameSync(req.file.path, filePath);

        // 5️⃣ Pasar al use case los datos para guardar en DB
        const imageData = {
            ...data,
            path: filePath // la ruta completa del archivo
        };

        const image = await imageUseCases.createImage(imageData);

        const response = ImageResponseSchema.parse(image);

        return res.status(201).json({ success: true, data: response });

    } catch (err) {
        if (err instanceof ZodError) {
            return res.status(400).json({
                success: false,
                detail: 'Validation error',
                issues: err.errors
            });
        }

        return res.status(500).json({
            success: false,
            detail: err.message || 'Unexpected error'
        });
    }
};