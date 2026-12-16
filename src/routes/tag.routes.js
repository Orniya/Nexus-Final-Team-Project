import express from "express";

import {
  createTagController,
  getAllTagsController,
} from "../controllers/tag.controller.js";

import { authenticate } from "../middleware/auth.middleware.js";
import { authorize } from "../middleware/authorize.middleware.js";
import { validate } from "../middleware/validate.middleware.js";
import { createTagSchema } from "../validators/tag.validator.js";
import { getQuestionsByTagController } from "../controllers/tag.controller.js";

const router = express.Router();


/**
 * @swagger
 * tags:
 *   name: Tags
 *   description: Tag creation and question categorization
 */

/**
 * @swagger
 * /api/tags:
 *   post:
 *     summary: Create a new tag
 *     tags: [Tags]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *                 example: javascript
 *     responses:
 *       201:
 *         description: Tag created successfully
 *       400:
 *         description: Validation failed
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin access required
 *       409:
 *         description: Tag already exists
 */
// Create a tag (Admin only)
router.post(
  "/",
  authenticate,
  authorize("ADMIN"),
  validate(createTagSchema),
  createTagController
);


/**
 * @swagger
 * /api/tags:
 *   get:
 *     summary: Retrieve all available tags
 *     tags: [Tags]
 *     responses:
 *       200:
 *         description: Tags retrieved successfully
 */
// Retrieve all tags (Public)
router.get("/", getAllTagsController);

/**
 * @swagger
 * /api/tags/{tagId}/questions:
 *   get:
 *     summary: Retrieve questions associated with a tag
 *     tags: [Tags]
 *     parameters:
 *       - in: path
 *         name: tagId
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID of the tag
 *     responses:
 *       200:
 *         description: Questions retrieved successfully
 *       400:
 *         description: Invalid tag ID
 *       404:
 *         description: Tag not found
 */

router.get(
  "/:tagId/questions",
  getQuestionsByTagController
);

export default router;