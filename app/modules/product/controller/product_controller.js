import { ZodError } from 'zod';
import { ProductRepositoryImpl } from './../infrastructure/repository/product_repository_impl.js'
import { ProductUseCases } from './../use_cases/product_use_cases.js';
import { ProductCreateSchema, ProductUpdateSchema, ProductResponseSchema, ProductDeleteResponseSchema } from './../schemas/product_schema.js';

const productRepository = new ProductRepositoryImpl();
const productUseCases = new ProductUseCases(productRepository);

export const createProduct = async (req, res) => {
    try {
        const data = ProductCreateSchema.parse(req.body);
        const product = await productUseCases.createProduct(data);
        const response = ProductResponseSchema.parse(product);
        return res.status(201).json({
            success: true,
            data: response
        });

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

export const getProducts = async (req, res) => {
    try {
        const products = await productUseCases.listProducts();
        const response = products.map((p) => ProductResponseSchema.parse(p));
        return res.status(200).json({
            success: true,
            data: response
        });
    } catch (err) {
        return res.status(404).json({
            success: false,
            detail: err.message
        });
    }
};

export const getProductById = async (req, res) => {
    try {
        const product = await productUseCases.getProductById(+req.params.id);
        const response = ProductResponseSchema.parse(product);
        return res.status(200).json({
            success: true,
            data: response
        });
    } catch (err) {
        return res.status(404).json({
            success: false,
            detail: err.message
        });
    }
};

export const updateProduct = async (req, res) => {
    try {
        const data = ProductUpdateSchema.parse(req.body);
        const product = await productUseCases.updateProduct(+req.params.id, data);
        const response = ProductResponseSchema.parse(product);
        return res.status(200).json({
            success: true,
            data: response
        });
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

export const deleteProduct = async (req, res) => {
    try {
        await productUseCases.deleteProduct(+req.params.id);

        const response = ProductDeleteResponseSchema.parse({
            success: true,
            detail: 'Product deleted successfully'
        });

        return res.status(200).json(response);

    } catch (err) {
        const response = ProductDeleteResponseSchema.safeParse({
            success: false,
            detail: err.message
        });

        if (!response.success) {
            return res.status(500).json({
                success: false,
                detail: 'Internal response validation error',
                issues: response.error.errors
            });
        }

        return res.status(404).json(response.data);
    }
};