import {
  createQuestion,
  getAllQuestions,
  getQuestionById,
  updateQuestion,
  deleteQuestion,
} from "../services/question.service.js";


export const createQuestionController = async (req, res, next) => {
  try {
    const question = await createQuestion({
      ...req.body,
      authorId: req.user.userId,
    });

    return res.status(201).json({
      success: true,
      message: "Question created successfully.",
      data: question,
    });
  } catch (error) {
    next(error);
  }
};

export const getAllQuestionsController = async (req, res, next) => {
  try {
    const result = await getAllQuestions(req.validatedQuery);

    res.status(200).json({
      success: true,
      message: "Questions retrieved successfully.",
      data: result.questions,
      pagination: result.pagination,
    });
  } catch (error) {
    next(error);
  }
};

export const getQuestionByIdController = async (req, res, next) => {
  try {
    const question = await getQuestionById(req.params.id);

    return res.status(200).json({
      success: true,
      message: "Question retrieved successfully.",
      data: question,
    });
  } catch (error) {
    next(error);
  }
};

export const updateQuestionController = async (req, res, next) => {
  try {
    const updatedQuestion = await updateQuestion(
      req.params.id,
      req.user.userId,
      req.body
    );

    res.status(200).json({
      success: true,
      message: "Question updated successfully.",
      data: updatedQuestion,
    });
  } catch (error) {
    next(error);
  }
};
export const deleteQuestionController = async (req, res, next) => {
  try {
    await deleteQuestion(req.params.id, req.user.userId);

    res.status(200).json({
      success: true,
      message: "Question deleted successfully.",
    });
  } catch (error) {
    next(error);
  }
};