const express = require('express');
const router = express.Router();
const {
  addSchool,
  listSchools,
} = require('../controllers/schoolController');
const {
  validateSchoolInput,
  validateListSchoolsParams,
} = require('../middleware/validation');

router.post('/addSchool', validateSchoolInput, addSchool);

router.get('/listSchools', validateListSchoolsParams, listSchools);

module.exports = router;
