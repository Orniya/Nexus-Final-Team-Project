import {
  voteOnQuestion,
  voteOnAnswer,
  getQuestionVoteCounts,
  getAnswerVoteCounts,
} from "../services/vote.service.js";

export const voteOnQuestionController = async (req, res, next) => {
  try {
    const result = await voteOnQuestion(
      req.params.questionId,
      req.user.userId,
      req.body.type,
    );

    res.status(200).json({
      success: true,
      message: `Question vote ${result.action} successfully.`,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const voteOnAnswerController = async (req, res, next) => {
  try {
    const result = await voteOnAnswer(
      req.params.answerId,
      req.user.userId,
      req.body.type,
    );

    res.status(200).json({
      success: true,
      message: `Answer vote ${result.action} successfully.`,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const getQuestionVoteCountsController = async (req, res, next) => {
  try {
    const counts = await getQuestionVoteCounts(req.params.questionId);

    res.status(200).json({
      success: true,
      message: "Question vote counts retrieved successfully.",
      data: counts,
    });
  } catch (error) {
    next(error);
  }
};

export const getAnswerVoteCountsController = async (req, res, next) => {
  try {
    const counts = await getAnswerVoteCounts(req.params.answerId);

    res.status(200).json({
      success: true,
      message: "Answer vote counts retrieved successfully.",
      data: counts,
    });
  } catch (error) {
    next(error);
  }
};
