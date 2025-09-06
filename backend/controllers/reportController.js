const Report = require('../models/Report');

exports.addReport = async (req, res) => {
  const { patientId, reportType, description, fileUrl } = req.body;
  const report = new Report({ patientId, reportType, description, fileUrl });
  await report.save();
  res.status(201).json(report);
};

exports.getReports = async (req, res) => {
  const reports = await Report.find();
  res.json(reports);
};

exports.getPatientReports = async (req, res) => {
  const { patientId } = req.params;
  const reports = await Report.find({ patientId });
  res.json(reports);
};
