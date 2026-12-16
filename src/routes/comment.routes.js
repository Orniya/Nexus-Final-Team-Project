import express from "express";

import {
  createCommentController,
  getCommentsController,
  updateCommentController,
  deleteCommentController,
} from "../controllers/comment.controller.js";

import { authenticate } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.middleware.js";

import {
  createCommentSchema,
  updateCommentSchema,
} from "../validators/comment.validator.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Comments
 *   description: Comment management for questions and answers
 */

/**
 * @swagger
 * /api/questions/{questionId}/comments:
 *   post:
 *     summary: Add a comment to a question
 *     tags: [Comments]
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
 *                 example: This is a helpful question.
 *     responses:
 *       201:
 *         description: Comment created successfully
 *       400:
 *         description: Invalid question ID or validation failed
 *       401:
 *         description: Authentication required
 *       404:
 *         description: Question not found
 */
// Comments on questions
router.post(
  "/questions/:questionId/comments",
  authenticate,
  validate(createCommentSchema),
  createCommentController,
);

/**
 * @swagger
 * /api/questions/{questionId}/comments:
 *   get:
 *     summary: Retrieve comments on a question
 *     tags: [Comments]
 *     parameters:
 *       - in: path
 *         name: questionId
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID of the question
 *     responses:
 *       200:
 *         description: Comments retrieved successfully
 *       400:
 *         description: Invalid question ID
 *       404:
 *         description: Question not found
 */

router.get("/questions/:questionId/comments", getCommentsController);

/**
 * @swagger
 * /api/answers/{answerId}/comments:
 *   post:
 *     summary: Add a comment to an answer
 *     tags: [Comments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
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
 *                 example: This explanation makes the concept much clearer.
 *     responses:
 *       201:
 *         description: Comment created successfully
 *       400:
 *         description: Invalid answer ID or validation failed
 *       401:
 *         description: Authentication required
 *       404:
 *         description: Answer not found
 */
// Comments on answers
router.post(
  "/answers/:answerId/comments",
  authenticate,
  validate(createCommentSchema),
  createCommentController,
);

/**
 * @swagger
 * /api/answers/{answerId}/comments:
 *   get:
 *     summary: Retrieve comments on an answer
 *     tags: [Comments]
 *     parameters:
 *       - in: path
 *         name: answerId
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID of the answer
 *     responses:
 *       200:
 *         description: Comments retrieved successfully
 *       400:
 *         description: Invalid answer ID
 *       404:
 *         description: Answer not found
 */

router.get("/answers/:answerId/comments", getCommentsController);

/**
 * @swagger
 * /api/comments/{commentId}:
 *   patch:
 *     summary: Update an existing comment
 *     tags: [Comments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: commentId
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID of the comment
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
 *                 example: This is my updated comment.
 *     responses:
 *       200:
 *         description: Comment updated successfully
 *       400:
 *         description: Invalid comment ID or validation failed
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Only the comment author can update it
 *       404:
 *         description: Comment not found
 */

// Update and delete comments
router.patch(
  "/comments/:commentId",
  authenticate,
  validate(updateCommentSchema),
  updateCommentController,
);

/**
 * @swagger
 * /api/comments/{commentId}:
 *   delete:
 *     summary: Delete a comment
 *     tags: [Comments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: commentId
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID of the comment
 *     responses:
 *       200:
 *         description: Comment deleted successfully
 *       400:
 *         description: Invalid comment ID
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Only the comment author can delete it
 *       404:
 *         description: Comment not found
 */
router.delete("/comments/:commentId", authenticate, deleteCommentController);

export default router;
