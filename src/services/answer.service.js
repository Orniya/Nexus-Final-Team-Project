import prisma from "../config/prisma.js";

export const createAnswer = async (questionId, authorId, content) => {
  const id = Number(questionId);

  if (!Number.isInteger(id) || id <= 0) {
    const error = new Error("Invalid question ID.");
    error.statusCode = 400;
    throw error;
  }

  const question = await prisma.question.findUnique({
    where: { id },
  });

  if (!question) {
    const error = new Error("Question not found.");
    error.statusCode = 404;
    throw error;
  }

  const answer = await prisma.answer.create({
    data: {
      content,
      authorId,
      questionId: id,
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

  return answer;
};

export const getAnswersByQuestionId = async (questionId) => {
  const id = Number(questionId);

  if (!Number.isInteger(id) || id <= 0) {
    const error = new Error("Invalid question ID.");
    error.statusCode = 400;
    throw error;
  }

  const question = await prisma.question.findUnique({
    where: { id },
  });

  if (!question) {
    const error = new Error("Question not found.");
    error.statusCode = 404;
    throw error;
  }

  const answers = await prisma.answer.findMany({
    where: { questionId: id },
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

  return answers;
};

export const updateAnswer = async (questionId, answerId, authorId, content) => {
  const qId = Number(questionId);
  const aId = Number(answerId);

  if (
    !Number.isInteger(qId) ||
    qId <= 0 ||
    !Number.isInteger(aId) ||
    aId <= 0
  ) {
    const error = new Error("Invalid question or answer ID.");
    error.statusCode = 400;
    throw error;
  }

  const answer = await prisma.answer.findFirst({
    where: {
      id: aId,
      questionId: qId,
    },
  });

  if (!answer) {
    const error = new Error("Answer not found for this question.");
    error.statusCode = 404;
    throw error;
  }

  if (answer.authorId !== authorId) {
    const error = new Error("You can only update your own answers.");
    error.statusCode = 403;
    throw error;
  }

  return await prisma.answer.update({
    where: { id: aId },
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

export const deleteAnswer = async (questionId, answerId, authorId) => {
  const qId = Number(questionId);
  const aId = Number(answerId);

  if (
    !Number.isInteger(qId) ||
    qId <= 0 ||
    !Number.isInteger(aId) ||
    aId <= 0
  ) {
    const error = new Error("Invalid question or answer ID.");
    error.statusCode = 400;
    throw error;
  }

  const answer = await prisma.answer.findFirst({
    where: {
      id: aId,
      questionId: qId,
    },
  });

  if (!answer) {
    const error = new Error("Answer not found for this question.");
    error.statusCode = 404;
    throw error;
  }

  if (answer.authorId !== authorId) {
    const error = new Error("You can only delete your own answers.");
    error.statusCode = 403;
    throw error;
  }

  await prisma.$transaction([
    prisma.comment.deleteMany({
      where: { answerId: aId },
    }),
    prisma.answerVote.deleteMany({
      where: { answerId: aId },
    }),
    prisma.answer.delete({
      where: { id: aId },
    }),
  ]);

  return answer;
};

export const acceptAnswer = async (questionId, answerId, userId) => {
  const qId = Number(questionId);
  const aId = Number(answerId);

  if (
    !Number.isInteger(qId) ||
    qId <= 0 ||
    !Number.isInteger(aId) ||
    aId <= 0
  ) {
    const error = new Error("Invalid question or answer ID.");
    error.statusCode = 400;
    throw error;
  }

  const question = await prisma.question.findUnique({
    where: { id: qId },
  });

  if (!question) {
    const error = new Error("Question not found.");
    error.statusCode = 404;
    throw error;
  }

  if (question.authorId !== userId) {
    const error = new Error("Only the question owner can accept an answer.");
    error.statusCode = 403;
    throw error;
  }

  const answer = await prisma.answer.findFirst({
    where: {
      id: aId,
      questionId: qId,
    },
  });

  if (!answer) {
    const error = new Error("Answer not found for this question.");
    error.statusCode = 404;
    throw error;
  }

  await prisma.$transaction([
    prisma.answer.updateMany({
      where: { questionId: qId },
      data: { isAccepted: false },
    }),
    prisma.answer.update({
      where: { id: aId },
      data: { isAccepted: true },
    }),
  ]);

  return await prisma.answer.findUnique({
    where: { id: aId },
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
