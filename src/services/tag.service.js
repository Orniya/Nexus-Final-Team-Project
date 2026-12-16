import prisma from "../config/prisma.js";

export const createTag = async (name) => {
  const normalizedName = name.toLowerCase();

  const existingTag = await prisma.tag.findUnique({
    where: { name: normalizedName },
  });

  if (existingTag) {
    const error = new Error("This tag already exists.");
    error.statusCode = 409;
    throw error;
  }

  return await prisma.tag.create({
    data: {
      name: normalizedName,
    },
  });
};

export const getAllTags = async () => {
  return await prisma.tag.findMany({
    orderBy: {
      name: "asc",
    },
  });
};

export const attachTagsToQuestion = async (questionId, tagIds, userId) => {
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

  if (question.authorId !== userId) {
    const error = new Error("You can only add tags to your own questions.");
    error.statusCode = 403;
    throw error;
  }

  const tags = await prisma.tag.findMany({
    where: {
      id: { in: tagIds },
    },
  });

  if (tags.length !== tagIds.length) {
    const error = new Error("One or more tags do not exist.");
    error.statusCode = 404;
    throw error;
  }

  return await prisma.question.update({
    where: { id },
    data: {
      tags: {
        connect: tagIds.map((tagId) => ({ id: tagId })),
      },
    },
    include: {
      tags: true,
    },
  });
};

export const getQuestionsByTag = async (tagId) => {
  const id = Number(tagId);

  if (!Number.isInteger(id) || id <= 0) {
    const error = new Error("Invalid tag ID.");
    error.statusCode = 400;
    throw error;
  }

  const tag = await prisma.tag.findUnique({
    where: { id },
  });

  if (!tag) {
    const error = new Error("Tag not found.");
    error.statusCode = 404;
    throw error;
  }

  return await prisma.question.findMany({
    where: {
      tags: {
        some: {
          id,
        },
      },
    },
    include: {
      author: {
        select: {
          id: true,
          name: true,
        },
      },
      tags: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};