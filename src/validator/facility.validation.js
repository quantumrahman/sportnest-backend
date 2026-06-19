import z from 'zod';

const validationSchema = z.object({
    facility_name: z
        .string('Facility name is required.')
        .trim()
        .min(10, 'Facility name must be at least 10 characters.'),
    facility_type: z.enum(
        [
            'Football Turf',
            'Badminton Court',
            'Tennis Court',
            'Swimming Pool',
            'Basketball Court',
        ],
        {
            message: 'Please select a valid facility type.',
        }
    ),
    location: z.string('Location is required.'),
    price_per_hour: z.coerce
        .number('Price per hour is required.')
        .min(0, 'Price per hour cannot be 0.')
        .positive('Price per hour cannot be negative.'),
    capacity: z.coerce
        .number('Capacity is required.')
        .min(1, 'Capacity must be at least 1 player.')
        .positive('Capacity cannot be negative.'),
    available_time_slots: z.string('Available time slots are required.'),
    description: z
        .string('Description is required.')
        .trim()
        .min(50, 'Description must be at least 50 characters.'),
    owner_email: z.email('Email is requried.').trim(),
});

export default validationSchema;
