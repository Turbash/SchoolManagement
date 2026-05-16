const validateSchoolInput = (req, res, next) => {
  const { name, address, latitude, longitude } = req.body;

  if (!name || !address || latitude === undefined || longitude === undefined) {
    return res.status(400).json({
      success: false,
      message: 'Missing required fields',
      required: ['name', 'address', 'latitude', 'longitude'],
    });
  }

  if (
    typeof name !== 'string' ||
    name.trim() === '' ||
    typeof address !== 'string' ||
    address.trim() === ''
  ) {
    return res.status(400).json({
      success: false,
      message: 'name and address cannot be empty',
    });
  }

  if (typeof latitude !== 'number' || typeof longitude !== 'number') {
    return res.status(400).json({
      success: false,
      message: 'latitude and longitude must be numbers',
    });
  }

  if (latitude < -90 || latitude > 90) {
    return res.status(400).json({
      success: false,
      message: 'latitude must be between -90 and 90',
    });
  }

  if (longitude < -180 || longitude > 180) {
    return res.status(400).json({
      success: false,
      message: 'longitude must be between -180 and 180',
    });
  }

  next();
};

const validateListSchoolsParams = (req, res, next) => {
  const { latitude, longitude } = req.query;

  if (latitude === undefined || longitude === undefined) {
    return res.status(400).json({
      success: false,
      message: 'Missing required query parameters',
      required: ['latitude', 'longitude'],
    });
  }

  const lat = parseFloat(latitude);
  const lon = parseFloat(longitude);

  if (isNaN(lat) || isNaN(lon)) {
    return res.status(400).json({
      success: false,
      message: 'latitude and longitude must be valid numbers',
    });
  }

  if (lat < -90 || lat > 90) {
    return res.status(400).json({
      success: false,
      message: 'latitude must be between -90 and 90',
    });
  }

  if (lon < -180 || lon > 180) {
    return res.status(400).json({
      success: false,
      message: 'longitude must be between -180 and 180',
    });
  }

  req.userLocation = { latitude: lat, longitude: lon };

  next();
};

module.exports = {
  validateSchoolInput,
  validateListSchoolsParams,
};
