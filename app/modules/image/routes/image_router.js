import { Router } from 'express';
import multer from 'multer';
import { uploadImage, deleteImage } from './../controller/image_controller.js';

const router = Router();
const upload = multer({ dest: 'uploads/' }); // carpeta de destino

router.post('/upload', upload.single('file'), uploadImage);
router.delete('/:id', deleteImage);

export default router;