import { ZodError } from 'zod';
import { SpecificationRepositoryImpl } from './../infrastructure/repository/specification_repository_impl.js';
import { SpecificationUseCase } from './../use_cases/specification_use_cases.js';
import { SpecificationCreateSchema, SpecificationUpdateSchema, SpecificationResponseSchema, SpecificationDeleteResponseSchema } from './../schemas/specification_schema.js';

const specificationRepository = new SpecificationRepositoryImpl();
const specificationUseCases = new SpecificationUseCase(specificationRepository);

export const createSpecification = async (req, res) => {
    try {
        const data = SpecificationCreateSchema.parse(req.body);
        const specification = await specificationUseCases.createSpecification(data);
        const response = SpecificationResponseSchema.parse(specification);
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

export const getSpecifications = async (req, res) => {
    try {
        const specifications = await specificationUseCases.listSpecifications();
        const response = specifications.map((s) => SpecificationResponseSchema.parse(s));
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

export const getSpecificationById = async (req, res) => {
    try {
        const speficication = await specificationUseCases.getSpecificationById(+req.params.id);
        const response = SpecificationResponseSchema.parse(speficication);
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

export const updateSpecification = async (req, res) => {
    try {
        const data = SpecificationUpdateSchema.parse(req.body);
        const specification = await specificationUseCases.updateSpecification(+req.params.id, data);
        const response = SpecificationResponseSchema.parse(specification);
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

export const deleteSpecification = async (req, res) => {
    try {
        await specificationUseCases.deleteSpecification(+req.params.id);

        const response = SpecificationDeleteResponseSchema.parse({
            success: true,
            detail: 'Specification deleted successfully'
        });

        return res.status(200).json(response);

    } catch (err) {
        const response = SpecificationDeleteResponseSchema.safeParse({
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