import express from 'express';
import { createSpecification, getSpecifications, getSpecificationById, updateSpecification, deleteSpecification } from './../controllers/specification_controller.js'

const router = express.Router();

router.post('/', createSpecification);
router.get('/', getSpecifications);
router.get('/:id', getSpecificationById);
router.put('/:id', updateSpecification);
router.delete('/:id', deleteSpecification);

export default router;