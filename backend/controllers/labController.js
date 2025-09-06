const LabTest = require('../models/LabTest');

exports.addLabTest = async (req, res) => {
  const test = new LabTest(req.body);
  await test.save();
  res.status(201).json(test);
};

exports.getAllTests = async (req, res) => {
  const tests = await LabTest.find();
  res.json(tests);
};

exports.getPatientTests = async (req, res) => {
  const { patientId } = req.params;
  const tests = await LabTest.find({ patientId });
  res.json(tests);
};

exports.uploadReport = async (req, res) => {
  const { patientId, testName, result } = req.body;
  const fileUrl = `/uploads/lab-reports/${req.file.filename}`;
  const report = new LabTest({ patientId, testName, result, fileUrl });
  await report.save();
  res.status(201).json(report);
};

