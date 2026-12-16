import {
  getUserProfile,
  getUserQuestions,
  getUserAnswers,
} from "../services/user.service.js";

export const getUserProfileController = async (req, res, next) => {
  try {
    const user = await getUserProfile(req.params.userId);

    res.status(200).json({
      success: true,
      message: "User profile retrieved successfully.",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

export const getUserQuestionsController = async (req, res, next) => {
  try {
    const questions = await getUserQuestions(req.params.userId);

    res.status(200).json({
      success: true,
      message: "User questions retrieved successfully.",
      data: questions,
    });
  } catch (error) {
    next(error);
  }
};

export const getUserAnswersController = async (req, res, next) => {
  try {
    const answers = await getUserAnswers(req.params.userId);

    res.status(200).json({
      success: true,
      message: "User answers retrieved successfully.",
      data: answers,
    });
  } catch (error) {
    next(error);
  }
};