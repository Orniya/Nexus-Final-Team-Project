import prisma from "../config/prisma.js";

export const createQuestion = async ({ title, content, authorId }) => {
  const question = await prisma.question.create({
    data: {
      title,
      content,
      authorId,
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

  return question;
};

export const getAllQuestions = async ({
  search,
  page,
  limit,
  sort,
}) => {
  const skip = (page - 1) * limit;

  const where = {};

  // Search by title or content
  if (search) {
    where.OR = [
      {
        title: {
          contains: search,
          mode: "insensitive",
        },
      },
      {
        content: {
          contains: search,
          mode: "insensitive",
        },
      },
    ];
  }

  // Filter unanswered questions
  if (sort === "unanswered") {
    where.answers = {
      none: {},
    };
  }

  // Determine sorting
  let orderBy = { createdAt: "desc" };

  if (sort === "popular") {
    orderBy = { votes: { _count: "desc" } };
  }

  const [questions, totalQuestions] = await Promise.all([
    prisma.question.findMany({
      where,
      skip,
      take: limit,
      orderBy,
      include: {
        author: {
          select: {
            id: true,
            name: true,
          },
        },
        tags: true,
        _count: {
          select: {
            votes: true,
            answers: true,
          },
        },
      },
    }),

    prisma.question.count({ where }),
  ]);

  return {
    questions,
    pagination: {
      totalQuestions,
      currentPage: page,
      totalPages: Math.ceil(totalQuestions / limit),
      pageSize: limit,
    },
  };
};

export const getQuestionById = async (questionId) => {
  const id = Number(questionId);

  // Validate the question ID
  if (!Number.isInteger(id) || id <= 0) {
    const error = new Error("Invalid question ID.");
    error.statusCode = 400;
    throw error;
  }

  const question = await prisma.question.findUnique({
    where: {
      id,
    },
    include: {
      author: {
        select: {
          id: true,
          name: true,
        },
      },
      answers: true,
      tags: true,
    },
  });

  if (!question) {
    const error = new Error("Question not found.");
    error.statusCode = 404;
    throw error;
  }

  return question;
};


export const updateQuestion = async (questionId, authorId, data) => {
  const id = Number(questionId);

  if (!Number.isInteger(id) || id <= 0) {
    const error = new Error("Invalid question ID.");
    error.statusCode = 400;
    throw error;
  }

  const existingQuestion = await prisma.question.findUnique({
    where: { id },
  });

  if (!existingQuestion) {
    const error = new Error("Question not found.");
    error.statusCode = 404;
    throw error;
  }

  if (existingQuestion.authorId !== authorId) {
    const error = new Error("You can only update your own questions.");
    error.statusCode = 403;
    throw error;
  }

  const updatedQuestion = await prisma.question.update({
    where: { id },
    data,
    include: {
      author: {
        select: {
          id: true,
          name: true,
        },
      },
    },
  });

  return updatedQuestion;
};

export const deleteQuestion = async (questionId, authorId) => {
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

  if (question.authorId !== authorId) {
    const error = new Error("You can only delete your own questions.");
    error.statusCode = 403;
    throw error;
  }

  await prisma.$transaction(async (tx) => {
    const answers = await tx.answer.findMany({
      where: { questionId: id },
      select: { id: true },
    });

    const answerIds = answers.map((answer) => answer.id);

    await tx.comment.deleteMany({
      where: {
        OR: [
          { questionId: id },
          { answerId: { in: answerIds } },
        ],
      },
    });

    await tx.answerVote.deleteMany({
      where: {
        answerId: { in: answerIds },
      },
    });

    await tx.answer.deleteMany({
      where: { questionId: id },
    });

    await tx.questionVote.deleteMany({
      where: { questionId: id },
    });

    await tx.question.delete({
      where: { id },
    });
  });

  return question;
};


