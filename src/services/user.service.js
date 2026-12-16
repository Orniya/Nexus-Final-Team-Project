import prisma from "../config/prisma.js";

export const getUserProfile = async (userId) => {
  const id = Number(userId);

  if (!Number.isInteger(id) || id <= 0) {
    const error = new Error("Invalid user ID.");
    error.statusCode = 400;
    throw error;
  }

  const user = await prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      image: true,
      createdAt: true,
      _count: {
        select: {
          questions: true,
          answers: true,
        },
      },
    },
  });

  if (!user) {
    const error = new Error("User not found.");
    error.statusCode = 404;
    throw error;
  }

  return user;
};

export const getUserQuestions = async (userId) => {
  const id = Number(userId);

  if (!Number.isInteger(id) || id <= 0) {
    const error = new Error("Invalid user ID.");
    error.statusCode = 400;
    throw error;
  }

  const userExists = await prisma.user.findUnique({
    where: { id },
    select: { id: true },
  });

  if (!userExists) {
    const error = new Error("User not found.");
    error.statusCode = 404;
    throw error;
  }

  const questions = await prisma.question.findMany({
    where: { authorId: id },
    orderBy: { createdAt: "desc" },
    include: {
      tags: true,
      _count: {
        select: {
          answers: true,
          votes: true,
        },
      },
    },
  });

  return questions;
};

export const getUserAnswers = async (userId) => {
  const id = Number(userId);

  if (!Number.isInteger(id) || id <= 0) {
    const error = new Error("Invalid user ID.");
    error.statusCode = 400;
    throw error;
  }

  const userExists = await prisma.user.findUnique({
    where: { id },
    select: { id: true },
  });

  if (!userExists) {
    const error = new Error("User not found.");
    error.statusCode = 404;
    throw error;
  }

  const answers = await prisma.answer.findMany({
    where: { authorId: id },
    orderBy: { createdAt: "desc" },
    include: {
      question: {
        select: {
          id: true,
          title: true,
        },
      },
      _count: {
        select: {
          votes: true,
        },
      },
    },
  });

  return answers;
};