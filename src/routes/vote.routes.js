import express from "express";

import {
  voteOnQuestionController,
  voteOnAnswerController,
  getQuestionVoteCountsController,
  getAnswerVoteCountsController,
} from "../controllers/vote.controller.js";

import { authenticate } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.middleware.js";
import { voteSchema } from "../validators/vote.validator.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Voting
 *   description: Voting on questions and answers
 */

/**
 * @swagger
 * /api/questions/{questionId}/vote:
 *   post:
 *     summary: Vote on a question
 *     tags: [Voting]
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
 *               - type
 *             properties:
 *               type:
 *                 type: string
 *                 enum: [UPVOTE, DOWNVOTE]
 *                 example: UPVOTE
 *     responses:
 *       200:
 *         description: Vote created, updated, or removed successfully
 *       400:
 *         description: Invalid question ID or vote type
 *       401:
 *         description: Authentication required
 *       404:
 *         description: Question not found
 */
// Question voting
router.post(
  "/questions/:questionId/vote",
  authenticate,
  validate(voteSchema),
  voteOnQuestionController,
);

/**
 * @swagger
 * /api/questions/{questionId}/votes:
 *   get:
 *     summary: Retrieve question vote counts
 *     tags: [Voting]
 *     parameters:
 *       - in: path
 *         name: questionId
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID of the question
 *     responses:
 *       200:
 *         description: Vote counts retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 upvotes:
 *                   type: integer
 *                   example: 12
 *                 downvotes:
 *                   type: integer
 *                   example: 3
 *                 score:
 *                   type: integer
 *                   example: 9
 *       400:
 *         description: Invalid question ID
 *       404:
 *         description: Question not found
 */

router.get("/questions/:questionId/votes", getQuestionVoteCountsController);

/**
 * @swagger
 * /api/answers/{answerId}/vote:
 *   post:
 *     summary: Vote on an answer
 *     tags: [Voting]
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
 *               - type
 *             properties:
 *               type:
 *                 type: string
 *                 enum: [UPVOTE, DOWNVOTE]
 *                 example: UPVOTE
 *     responses:
 *       200:
 *         description: Vote created, updated, or removed successfully
 *       400:
 *         description: Invalid answer ID or vote type
 *       401:
 *         description: Authentication required
 *       404:
 *         description: Answer not found
 */
// Answer voting
router.post(
  "/answers/:answerId/vote",
  authenticate,
  validate(voteSchema),
  voteOnAnswerController,
);

/**
 * @swagger
 * /api/answers/{answerId}/votes:
 *   get:
 *     summary: Retrieve answer vote counts
 *     tags: [Voting]
 *     parameters:
 *       - in: path
 *         name: answerId
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID of the answer
 *     responses:
 *       200:
 *         description: Vote counts retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 upvotes:
 *                   type: integer
 *                   example: 8
 *                 downvotes:
 *                   type: integer
 *                   example: 2
 *                 score:
 *                   type: integer
 *                   example: 6
 *       400:
 *         description: Invalid answer ID
 *       404:
 *         description: Answer not found
 */

router.get("/answers/:answerId/votes", getAnswerVoteCountsController);

export default router;
