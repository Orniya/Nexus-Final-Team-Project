import {
  createComment,
  getComments,
  updateComment,
  deleteComment,
} from "../services/comment.service.js";

export const createCommentController = async (req, res, next) => {
  try {
    const comment = await createComment(
      req.body.content,
      req.user.userId,
      req.params.questionId,
      req.params.answerId,
    );

    res.status(201).json({
      success: true,
      message: "Comment created successfully.",
      data: comment,
    });
  } catch (error) {
    next(error);
  }
};

export const getCommentsController = async (req, res, next) => {
  try {
    const comments = await getComments(
      req.params.questionId,
      req.params.answerId,
    );

    res.status(200).json({
      success: true,
      message: "Comments retrieved successfully.",
      count: comments.length,
      data: comments,
    });
  } catch (error) {
    next(error);
  }
};

export const updateCommentController = async (req, res, next) => {
  try {
    const comment = await updateComment(
      req.params.commentId,
      req.body.content,
      req.user.userId,
    );

    res.status(200).json({
      success: true,
      message: "Comment updated successfully.",
      data: comment,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteCommentController = async (req, res, next) => {
  try {
    const comment = await deleteComment(req.params.commentId, req.user.userId);

    res.status(200).json({
      success: true,
      message: "Comment deleted successfully.",
      data: comment,
    });
  } catch (error) {
    next(error);
  }
};
