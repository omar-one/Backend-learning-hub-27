import { Router } from "express";
import { getAllTreasures, createTreasure, getTreasureById } from "../controllers/treasure.controller";
import { authMiddleware } from "../middleware/auth";
import { validateTreasure } from "../middleware/validateTreasure";

const router = Router();

/**
 * @swagger
 * /treasures:
 *   get:
 *     tags: [Treasures]
 *     summary: List all treasures
 *     parameters:
 *       - in: query
 *         name: category
 *         schema: { type: string }
 *         description: Optional category filter
 *     responses:
 *       200:
 *         description: Treasures retrieved successfully
 *       500:
 *         description: Server error
 */
router.get("/", getAllTreasures);

/**
 * @swagger
 * /treasures:
 *   post:
 *     tags: [Treasures]
 *     summary: Create a treasure
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, category, value]
 *             properties:
 *               name: { type: string }
 *               category: { type: string }
 *               value: { type: number }
 *               description: { type: string }
 *     responses:
 *       201:
 *         description: Treasure created successfully
 *       400:
 *         description: Invalid treasure data
 *       401:
 *         description: Missing or invalid JWT
 *       500:
 *         description: Server error
 */
router.post("/", authMiddleware, validateTreasure, createTreasure);

/**
 * @swagger
 * /treasures/{id}:
 *   get:
 *     tags: [Treasures]
 *     summary: Get a treasure by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Treasure retrieved successfully
 *       404:
 *         description: Treasure not found
 */
router.get("/:id", getTreasureById);


export default router;
