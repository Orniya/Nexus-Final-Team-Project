import prisma from "../config/prisma.js";

export const createComment = async (content, userId, questionId, answerId) => {
  const qId = questionId ? Number(questionId) : null;
  const aId = answerId ? Number(answerId) : null;

  if ((qId === null && aId === null) || (qId !== null && aId !== null)) {
    const error = new Error(
      "A comment must belong to either a question or an answer.",
    );
    error.statusCode = 400;
    throw error;
  }

  if (qId !== null && (!Number.isInteger(qId) || qId <= 0)) {
    const error = new Error("Invalid question ID.");
    error.statusCode = 400;
    throw error;
  }

  if (aId !== null && (!Number.isInteger(aId) || aId <= 0)) {
    const error = new Error("Invalid answer ID.");
    error.statusCode = 400;
    throw error;
  }

  if (qId !== null) {
    const question = await prisma.question.findUnique({
      where: { id: qId },
    });

    if (!question) {
      const error = new Error("Question not found.");
      error.statusCode = 404;
      throw error;
    }
  }

  if (aId !== null) {
    const answer = await prisma.answer.findUnique({
      where: { id: aId },
    });

    if (!answer) {
      const error = new Error("Answer not found.");
      error.statusCode = 404;
      throw error;
    }
  }

  return await prisma.comment.create({
    data: {
      content,
      authorId: userId,
      questionId: qId,
      answerId: aId,
    },
    include: {
      author: {
        select: {
          id: true,
          name: true,
        },
      },
    },
  });
};

export const getComments = async (questionId, answerId) => {
  const qId = questionId ? Number(questionId) : null;
  const aId = answerId ? Number(answerId) : null;

  if ((qId === null && aId === null) || (qId !== null && aId !== null)) {
    const error = new Error("Provide either a question ID or an answer ID.");
    error.statusCode = 400;
    throw error;
  }

  if (qId !== null && (!Number.isInteger(qId) || qId <= 0)) {
    const error = new Error("Invalid question ID.");
    error.statusCode = 400;
    throw error;
  }

  if (aId !== null && (!Number.isInteger(aId) || aId <= 0)) {
    const error = new Error("Invalid answer ID.");
    error.statusCode = 400;
    throw error;
  }

  const target =
    qId !== null
      ? await prisma.question.findUnique({ where: { id: qId } })
      : await prisma.answer.findUnique({ where: { id: aId } });

  if (!target) {
    const error = new Error(
      qId !== null ? "Question not found." : "Answer not found.",
    );
    error.statusCode = 404;
    throw error;
  }

  return await prisma.comment.findMany({
    where: qId !== null ? { questionId: qId } : { answerId: aId },
    include: {
      author: {
        select: {
          id: true,
          name: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};

export const updateComment = async (commentId, content, userId) => {
  const id = Number(commentId);

  if (!Number.isInteger(id) || id <= 0) {
    const error = new Error("Invalid comment ID.");
    error.statusCode = 400;
    throw error;
  }

  const comment = await prisma.comment.findUnique({
    where: { id },
  });

  if (!comment) {
    const error = new Error("Comment not found.");
    error.statusCode = 404;
    throw error;
  }

  if (comment.authorId !== userId) {
    const error = new Error("You can only update your own comments.");
    error.statusCode = 403;
    throw error;
  }

  return await prisma.comment.update({
    where: { id },
    data: { content },
    include: {
      author: {
        select: {
          id: true,
          name: true,
        },
      },
    },
  });
};

export const deleteComment = async (commentId, userId) => {
  const id = Number(commentId);

  if (!Number.isInteger(id) || id <= 0) {
    const error = new Error("Invalid comment ID.");
    error.statusCode = 400;
    throw error;
  }

  const comment = await prisma.comment.findUnique({
    where: { id },
  });

  if (!comment) {
    const error = new Error("Comment not found.");
    error.statusCode = 404;
    throw error;
  }

  if (comment.authorId !== userId) {
    const error = new Error("You can only delete your own comments.");
    error.statusCode = 403;
    throw error;
  }

  await prisma.comment.delete({
    where: { id },
  });

  return comment;
};
