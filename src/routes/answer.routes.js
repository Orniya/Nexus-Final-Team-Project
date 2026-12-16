import express from "express";
import {
  createAnswerController,
  getAnswersByQuestionIdController,
  updateAnswerController,
  deleteAnswerController,
  acceptAnswerController,
} from "../controllers/answer.controller.js";
import { authenticate } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.middleware.js";
import {
  createAnswerSchema,
  updateAnswerSchema,
} from "../validators/answer.validator.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Answers
 *   description: Answer management and acceptance
 */

/**
 * @swagger
 * /api/questions/{questionId}/answers:
 *   post:
 *     summary: Submit an answer to a question
 *     tags: [Answers]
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
 *               - content
 *             properties:
 *               content:
 *                 type: string
 *                 example: Node.js is a JavaScript runtime built on Chrome's V8 engine.
 *     responses:
 *       201:
 *         description: Answer created successfully
 *       400:
 *         description: Invalid question ID or validation failed
 *       401:
 *         description: Authentication required
 *       404:
 *         description: Question not found
 */
// POST /api/questions/:questionId/answers
router.post(
  "/:questionId/answers",
  authenticate,
  validate(createAnswerSchema),
  createAnswerController,
);

/**
 * @swagger
 * /api/questions/{questionId}/answers:
 *   get:
 *     summary: Retrieve all answers for a question
 *     tags: [Answers]
 *     parameters:
 *       - in: path
 *         name: questionId
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID of the question
 *     responses:
 *       200:
 *         description: Answers retrieved successfully
 *       400:
 *         description: Invalid question ID
 *       404:
 *         description: Question not found
 */
router.get("/:questionId/answers", getAnswersByQuestionIdController);

/**
 * @swagger
 * /api/questions/{questionId}/answers/{answerId}:
 *   patch:
 *     summary: Update an existing answer
 *     tags: [Answers]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: questionId
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID of the question
 *       - in: path
 *         name: answerId
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID of the answer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - content
 *             properties:
 *               content:
 *                 type: string
 *                 example: This is my updated answer with enough detail.
 *     responses:
 *       200:
 *         description: Answer updated successfully
 *       400:
 *         description: Invalid ID or validation failed
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Only the answer author can update it
 *       404:
 *         description: Answer or question not found
 */
router.patch(
  "/:questionId/answers/:answerId",
  authenticate,
  validate(updateAnswerSchema),
  updateAnswerController,
);

/**
 * @swagger
 * /api/questions/{questionId}/answers/{answerId}:
 *   delete:
 *     summary: Delete an answer
 *     tags: [Answers]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: questionId
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID of the question
 *       - in: path
 *         name: answerId
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID of the answer
 *     responses:
 *       200:
 *         description: Answer deleted successfully
 *       400:
 *         description: Invalid ID
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Only the answer author can delete it
 *       404:
 *         description: Answer or question not found
 */
router.delete(
  "/:questionId/answers/:answerId",
  authenticate,
  deleteAnswerController,
);

/**
 * @swagger
 * /api/questions/{questionId}/answers/{answerId}/accept:
 *   patch:
 *     summary: Accept an answer to a question
 *     tags: [Answers]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: questionId
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID of the question
 *       - in: path
 *         name: answerId
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID of the answer to accept
 *     responses:
 *       200:
 *         description: Answer accepted successfully
 *       400:
 *         description: Invalid question or answer ID
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Only the question owner can accept an answer
 *       404:
 *         description: Question or answer not found
 */
router.patch(
  "/:questionId/answers/:answerId/accept",
  authenticate,
  acceptAnswerController,
);

export default router;
