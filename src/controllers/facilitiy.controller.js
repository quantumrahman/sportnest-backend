import AppError from '../utils/app.error.js';
import facilityValidation from '../validator/facility.validation.js';

export const createFacility = async (req, res, next) => {
    try {
        const result = facilityValidation.safeParse(req.body);

        if (!result.success) {
            throw new AppError(400, result.error.issues[0].message);
        }

        console.log(result.data);

        return res.status(201).json({
            success: true,
            message: 'Facility create successfully.',
            data: '',
        });
    } catch (error) {
        return next(error);
    }
};
