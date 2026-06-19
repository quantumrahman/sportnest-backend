import fs from 'node:fs';
import AppError from '../utils/app.error.js';
import facilityValidation from '../validator/facility.validation.js';
import facilityModel from '../models/facility.models.js';
import cloudinary from '../config/cloudinary.config.js';

export const createFacility = async (req, res, next) => {
    try {
        const result = facilityValidation.safeParse(req.body);

        if (!result.success) {
            throw new AppError(400, result.error.issues[0].message);
        }

        if (!req.file) {
            throw new AppError(400, 'Facility image is required.');
        }

        const uploadImage = await cloudinary.uploader.upload(req.file.path, {
            folder: 'sportnest-facility',
        });

        if (uploadImage.secure_url) {
            await fs.promises.unlink(req.file.path);
        }

        const facilityOpt = {
            ...result.data,
            facility_image: uploadImage.secure_url,
            available_time_slots: result.data.available_time_slots.split(' '),
        };

        const facility = await facilityModel.create(facilityOpt);

        return res.status(201).json({
            success: true,
            message: 'Facility create successfully.',
            data: facility,
        });
    } catch (error) {
        return next(error);
    }
};
