import express from "express";
import {
  createQuestionController,
  getAllQuestionsController,
  getQuestionByIdController,
  updateQuestionController,
  deleteQuestionController,
} from "../controllers/question.controller.js";

import { validate, validateQuery} from "../middleware/validate.middleware.js";
import { authenticate } from "../middleware/auth.middleware.js";
import {
  createQuestionSchema,
  updateQuestionSchema,
  questionQuerySchema
} from "../validators/question.validator.js";

import { attachTagsController } from "../controllers/tag.controller.js";
import { attachTagsSchema } from "../validators/tag.validator.js";



const router = express.Router();


/**
 * @swagger
 * /api/questions:
 *   post:
 *     summary: Create a new question
 *     tags: [Questions]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - content
 *             properties:
 *               title:
 *                 type: string
 *                 example: What is Node.js?
 *               content:
 *                 type: string
 *                 example: I want to understand how Node.js works and why developers use it.
 *     responses:
 *       201:
 *         description: Question created successfully
 *       400:
 *         description: Validation failed
 *       401:
 *         description: Authentication required
 */
// POST /api/questions
router.post(
  "/",
  authenticate,
  validate(createQuestionSchema),
  createQuestionController
);


/**
 * @swagger
 * tags:
 *   name: Questions
 *   description: Question management and discovery
 */

/**
 * @swagger
 * /api/questions:
 *   get:
 *     summary: Retrieve all questions
 *     tags: [Questions]
 *     parameters:
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Search questions by title or content
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *           maximum: 50
 *         description: Number of questions per page
 *       - in: query
 *         name: sort
 *         schema:
 *           type: string
 *           enum: [newest, popular, unanswered]
 *           default: newest
 *         description: Sorting option
 *     responses:
 *       200:
 *         description: Questions retrieved successfully
 *       400:
 *         description: Invalid query parameters
 */

// GET /api/questions
router.get(
  "/",
  validateQuery(questionQuerySchema),
  getAllQuestionsController
);



/**
 * @swagger
 * /api/questions/{id}:
 *   get:
 *     summary: Retrieve a single question by ID
 *     tags: [Questions]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Question ID
 *     responses:
 *       200:
 *         description: Question retrieved successfully
 *       400:
 *         description: Invalid question ID
 *       404:
 *         description: Question not found
 */

// GET /api/questions/:id
router.get("/:id", getQuestionByIdController);


/**
 * @swagger
 * /api/questions/{id}:
 *   patch:
 *     summary: Update an existing question
 *     tags: [Questions]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Question ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 example: Updated question title
 *               content:
 *                 type: string
 *                 example: Updated question content with enough detail to explain the topic.
 *     responses:
 *       200:
 *         description: Question updated successfully
 *       400:
 *         description: Invalid ID or validation failed
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Only the question owner can update it
 *       404:
 *         description: Question not found
 */
// PATCH /api/questions/:id
router.patch(
  "/:id",
  authenticate,
  validate(updateQuestionSchema),
  updateQuestionController
);


/**
 * @swagger
 * /api/questions/{id}:
 *   delete:
 *     summary: Delete a question
 *     tags: [Questions]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Question ID
 *     responses:
 *       200:
 *         description: Question deleted successfully
 *       400:
 *         description: Invalid question ID
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Only the question owner can delete it
 *       404:
 *         description: Question not found
 */

// DELETE /api/questions/:id
router.delete(
  "/:id",
  authenticate,
  deleteQuestionController
);

/**
 * @swagger
 * /api/questions/{questionId}/tags:
 *   post:
 *     summary: Attach tags to a question
 *     tags: [Tags]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: questionId
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID of the question
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - tagIds
 *             properties:
 *               tagIds:
 *                 type: array
 *                 items:
 *                   type: integer
 *                 example: [1, 2]
 *     responses:
 *       200:
 *         description: Tags attached successfully
 *       400:
 *         description: Invalid question ID or tag IDs
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Only the question owner can attach tags
 *       404:
 *         description: Question or tag not found
 */

router.post(
  "/:questionId/tags",
  authenticate,
  validate(attachTagsSchema),
  attachTagsController
);
export default router;