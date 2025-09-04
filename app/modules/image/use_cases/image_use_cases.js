import { Image } from './../domain/image_entity.js';

export class ImageUseCases {
    constructor(imageRepository) {
        this.imageRepository = imageRepository;
    }

    async listImages() {
        return await this.imageRepository.findAll();
    }

    async getImageById(id) {
        const image = await this.imageRepository.findById(id);
        if (!image) throw new Error('Image not found');
        return image;
    }

    async createImage(data) {
        const imageEntity = new Image({
            path: data.path,
            entity_type: data.entity_type,
            entity_id: data.entity_id,
            image_type: data.image_type,
            is_primary: data.is_primary
        });

        return await this.imageRepository.create(imageEntity);
    }

    async updateImage(id, data) {
        const imageEntity = new Image({
            path: data.path,
            entity_type: data.entity_type,
            entity_id: data.entity_id,
            image_type: data.image_type,
            is_primary: data.is_primary
        });

        const updated = await this.imageRepository.update(id, imageEntity);
        if (!updated) throw new Error('Image not found');
        return updated;
    }

    async deleteImage(id) {
        const deleted = await this.imageRepository.delete(id);
        if (!deleted) throw new Error('Image not found');
        return { detail: 'Image deleted' };
    }
}