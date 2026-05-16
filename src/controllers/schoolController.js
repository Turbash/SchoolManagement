const School = require('../models/School');
const { calculateDistance } = require('../utils/distanceCalculator');

const addSchool = async (req, res, next) => {
  try {
    const schoolData = req.body;

    if (!schoolData.name || !schoolData.address || schoolData.latitude === undefined || schoolData.longitude === undefined) {
      const error = new Error('Missing required school fields');
      error.statusCode = 400;
      error.isValidationError = true;
      return next(error);
    }

    const school = await School.create(schoolData);

    res.status(201).json({
      success: true,
      message: 'School added successfully',
      data: school,
    });
  } catch (error) {
    console.error('[addSchool]:', error.message);
    next(error);
  }
};

const listSchools = async (req, res, next) => {
  try {
    const { latitude: userLat, longitude: userLon } = req.userLocation;

    const schools = await School.findAll();

    if (!Array.isArray(schools)) {
      throw new Error('Invalid schools data from database');
    }

    const schoolsWithDistance = schools.map((school) => {
      try {
        return {
          ...school,
          distance: calculateDistance(
            userLat,
            userLon,
            school.latitude,
            school.longitude
          ),
        };
      } catch (distError) {
        console.error('[listSchools] Distance calculation error for school', school.id, ':', distError.message);
        throw distError;
      }
    });

    schoolsWithDistance.sort((a, b) => a.distance - b.distance);

    res.status(200).json({
      success: true,
      message: 'Schools retrieved and sorted by proximity',
      userLocation: { latitude: userLat, longitude: userLon },
      data: schoolsWithDistance,
    });
  } catch (error) {
    console.error('[listSchools]:', error.message);
    next(error);
  }
};

module.exports = {
  addSchool,
  listSchools,
};
