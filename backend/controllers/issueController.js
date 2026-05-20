const issueService = require("../services/issueService");

async function getIssues(req, res) {
  try {
    const filters = {
      search: req.query.search,
      status: req.query.status,
      priority: req.query.priority
    };

    const issues = await issueService.getIssues(req.user.id, filters);

    res.status(200).json(issues);
  } catch (error) {
    res.status(error.status || 500).json({
      message: error.message || "Server error."
    });
  }
}

async function getIssueById(req, res) {
  try {
    const issue = await issueService.getIssueById(req.params.id, req.user.id);
    res.status(200).json(issue);
  } catch (error) {
    res.status(error.status || 500).json({
      message: error.message || "Server error."
    });
  }
}

async function createIssue(req, res) {
  try {
    const issue = await issueService.createIssue(req.body, req.user.id);

    res.status(201).json({
      message: "Issue created successfully.",
      issue
    });
  } catch (error) {
    res.status(error.status || 500).json({
      message: error.message || "Server error."
    });
  }
}

async function updateIssue(req, res) {
  try {
    const issue = await issueService.updateIssue(req.params.id, req.body, req.user.id);

    res.status(200).json({
      message: "Issue updated successfully.",
      issue
    });
  } catch (error) {
    res.status(error.status || 500).json({
      message: error.message || "Server error."
    });
  }
}

async function deleteIssue(req, res) {
  try {
    const result = await issueService.deleteIssue(req.params.id, req.user.id);
    res.status(200).json(result);
  } catch (error) {
    res.status(error.status || 500).json({
      message: error.message || "Server error."
    });
  }
}

module.exports = {
  getIssues,
  getIssueById,
  createIssue,
  updateIssue,
  deleteIssue
};