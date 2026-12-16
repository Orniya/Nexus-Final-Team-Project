import prisma from "../config/prisma.js";

export const voteOnQuestion = async (questionId, userId, type) => {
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

  const existingVote = await prisma.questionVote.findUnique({
    where: {
      userId_questionId: {
        userId,
        questionId: id,
      },
    },
  });

  // Same vote again: remove it.
  if (existingVote && existingVote.type === type) {
    await prisma.questionVote.delete({
      where: { id: existingVote.id },
    });

    return { action: "removed", vote: null };
  }

  // Different vote: update it.
  if (existingVote) {
    const vote = await prisma.questionVote.update({
      where: { id: existingVote.id },
      data: { type },
    });

    return { action: "updated", vote };
  }

  // First vote: create it.
  const vote = await prisma.questionVote.create({
    data: {
      type,
      userId,
      questionId: id,
    },
  });

  return { action: "created", vote };
};

export const voteOnAnswer = async (answerId, userId, type) => {
  const id = Number(answerId);

  if (!Number.isInteger(id) || id <= 0) {
    const error = new Error("Invalid answer ID.");
    error.statusCode = 400;
    throw error;
  }

  const answer = await prisma.answer.findUnique({
    where: { id },
  });

  if (!answer) {
    const error = new Error("Answer not found.");
    error.statusCode = 404;
    throw error;
  }

  const existingVote = await prisma.answerVote.findUnique({
    where: {
      userId_answerId: {
        userId,
        answerId: id,
      },
    },
  });

  if (existingVote && existingVote.type === type) {
    await prisma.answerVote.delete({
      where: { id: existingVote.id },
    });

    return { action: "removed", vote: null };
  }

  if (existingVote) {
    const vote = await prisma.answerVote.update({
      where: { id: existingVote.id },
      data: { type },
    });

    return { action: "updated", vote };
  }

  const vote = await prisma.answerVote.create({
    data: {
      type,
      userId,
      answerId: id,
    },
  });

  return { action: "created", vote };
};

export const getQuestionVoteCounts = async (questionId) => {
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

  const [upvotes, downvotes] = await Promise.all([
    prisma.questionVote.count({
      where: { questionId: id, type: "UPVOTE" },
    }),
    prisma.questionVote.count({
      where: { questionId: id, type: "DOWNVOTE" },
    }),
  ]);

  return {
    upvotes,
    downvotes,
    score: upvotes - downvotes,
  };
};

export const getAnswerVoteCounts = async (answerId) => {
  const id = Number(answerId);

  if (!Number.isInteger(id) || id <= 0) {
    const error = new Error("Invalid answer ID.");
    error.statusCode = 400;
    throw error;
  }

  const answer = await prisma.answer.findUnique({
    where: { id },
  });

  if (!answer) {
    const error = new Error("Answer not found.");
    error.statusCode = 404;
    throw error;
  }

  const [upvotes, downvotes] = await Promise.all([
    prisma.answerVote.count({
      where: { answerId: id, type: "UPVOTE" },
    }),
    prisma.answerVote.count({
      where: { answerId: id, type: "DOWNVOTE" },
    }),
  ]);

  return {
    upvotes,
    downvotes,
    score: upvotes - downvotes,
  };
};
