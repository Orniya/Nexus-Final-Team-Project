import express from "express";

import {
  getUserProfileController,
  getUserQuestionsController,
  getUserAnswersController,
} from "../controllers/user.controller.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: Public user profiles and activity
 */

/**
 * @swagger
 * /api/users/{userId}:
 *   get:
 *     summary: Retrieve a user profile
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID of the user
 *     responses:
 *       200:
 *         description: User profile retrieved successfully
 *       400:
 *         description: Invalid user ID
 *       404:
 *         description: User not found
 */
// GET /api/users/:userId
router.get("/:userId", getUserProfileController);

/**
 * @swagger
 * /api/users/{userId}/questions:
 *   get:
 *     summary: Retrieve questions posted by a user
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID of the user
 *     responses:
 *       200:
 *         description: User questions retrieved successfully
 *       400:
 *         description: Invalid user ID
 *       404:
 *         description: User not found
 */
// GET /api/users/:userId/questions
router.get("/:userId/questions", getUserQuestionsController);


/**
 * @swagger
 * /api/users/{userId}/answers:
 *   get:
 *     summary: Retrieve answers posted by a user
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID of the user
 *     responses:
 *       200:
 *         description: User answers retrieved successfully
 *       400:
 *         description: Invalid user ID
 *       404:
 *         description: User not found
 */
// GET /api/users/:userId/answers
router.get("/:userId/answers", getUserAnswersController);

export default router;