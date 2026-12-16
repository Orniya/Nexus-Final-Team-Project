import {
  createAnswer,
  getAnswersByQuestionId,
  updateAnswer,
  deleteAnswer,
  acceptAnswer,
} from "../services/answer.service.js";

export const createAnswerController = async (req, res, next) => {
  try {
    const answer = await createAnswer(
      req.params.questionId,
      req.user.userId,
      req.body.content,
    );

    res.status(201).json({
      success: true,
      message: "Answer created successfully.",
      data: answer,
    });
  } catch (error) {
    next(error);
  }
};

export const getAnswersByQuestionIdController = async (req, res, next) => {
  try {
    const answers = await getAnswersByQuestionId(req.params.questionId);

    res.status(200).json({
      success: true,
      message: "Answers retrieved successfully.",
      count: answers.length,
      data: answers,
    });
  } catch (error) {
    next(error);
  }
};

export const updateAnswerController = async (req, res, next) => {
  try {
    const answer = await updateAnswer(
      req.params.questionId,
      req.params.answerId,
      req.user.userId,
      req.body.content,
    );

    res.status(200).json({
      success: true,
      message: "Answer updated successfully.",
      data: answer,
    });
  } catch (error) {
    next(error);
  }
};
export const deleteAnswerController = async (req, res, next) => {
  try {
    await deleteAnswer(
      req.params.questionId,
      req.params.answerId,
      req.user.userId,
    );

    res.status(200).json({
      success: true,
      message: "Answer deleted successfully.",
    });
  } catch (error) {
    next(error);
  }
};

export const acceptAnswerController = async (req, res, next) => {
  try {
    const answer = await acceptAnswer(
      req.params.questionId,
      req.params.answerId,
      req.user.userId,
    );

    res.status(200).json({
      success: true,
      message: "Answer accepted successfully.",
      data: answer,
    });
  } catch (error) {
    next(error);
  }
};
