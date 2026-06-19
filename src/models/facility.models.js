import mongoose from 'mongoose';

const facilitySchema = new mongoose.Schema(
    {
        facility_name: {
            type: String,
            required: [true, 'Facility name is required.'],
            trim: true,
        },
        facility_type: {
            type: String,
            required: [true, 'Facility type is required.'],
            enum: [
                'Football Turf',
                'Badminton Court',
                'Tennis Court',
                'Swimming Pool',
                'Basketball Court',
            ],
        },
        facility_image: {
            type: String,
            required: [true, 'Facility image is required.'],
        },
        location: {
            type: String,
            required: [true, 'Location is required.'],
        },
        price_per_hour: {
            type: Number,
            required: [true, 'Price is required.'],
        },
        capacity: {
            type: Number,
            required: [true, 'Capacity is required.'],
        },
        available_time_slots: [
            {
                type: String,
                required: [true, 'Available time slots are required.'],
            },
        ],
        description: {
            type: String,
            required: [true, 'Description is required.'],
            trim: true,
        },
        owner_email: {
            type: String,
            required: [true, 'Owner email is required.'],
        },
    },
    { timestamps: true, versionKey: false }
);

const facilityModel = mongoose.model('Facilities', facilitySchema);

export default facilityModel;
