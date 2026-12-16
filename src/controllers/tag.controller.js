import {
  createTag,
  getAllTags,
  attachTagsToQuestion,
  getQuestionsByTag,
} from "../services/tag.service.js";

export const createTagController = async (req, res, next) => {
  try {
    const tag = await createTag(req.body.name);

    res.status(201).json({
      success: true,
      message: "Tag created successfully.",
      data: tag,
    });
  } catch (error) {
    next(error);
  }
};

export const getAllTagsController = async (req, res, next) => {
  try {
    const tags = await getAllTags();

    res.status(200).json({
      success: true,
      message: "Tags retrieved successfully.",
      data: tags,
    });
  } catch (error) {
    next(error);
  }
};


export const attachTagsController = async (req, res, next) => {
  try {
    const question = await attachTagsToQuestion(
      req.params.questionId,
      req.body.tagIds,
      req.user.userId
    );

    res.status(200).json({
      success: true,
      message: "Tags attached to question successfully.",
      data: question,
    });
  } catch (error) {
    next(error);
  }
};

export const getQuestionsByTagController = async (req, res, next) => {
  try {
    const questions = await getQuestionsByTag(req.params.tagId);

    res.status(200).json({
      success: true,
      message: "Questions retrieved successfully.",
      data: questions,
    });
  } catch (error) {
    next(error);
  }
};