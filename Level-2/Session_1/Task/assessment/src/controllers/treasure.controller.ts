import { Request, Response } from "express";
import { Treasure } from "../models/treasure.model";

export const getAllTreasures = async (req: Request, res: Response): Promise<Response> => {
  try {
    const category = typeof req.query.category === "string" ? req.query.category : undefined;
    const filter = category ? { category } : {};
    const treasures = await Treasure.find(filter);

    return res.status(200).json({ message: "Treasures retrieved successfully", treasures });
  } catch {
    return res.status(500).json({ message: "Server error" });
  }
};

export const createTreasure = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { name, category, value, description } = req.body;
    const treasure = await Treasure.create({ name, category, value, description });

    return res.status(201).json({ message: "Treasure created successfully", treasure });
  } catch {
    return res.status(500).json({ message: "Server error" });
  }
};

// BONUS
export const getTreasureById = async (req: Request, res: Response): Promise<Response> => {
  try {
    const treasure = await Treasure.findById(req.params.id);
    if (!treasure) {
      return res.status(404).json({ message: "Treasure not found" });
    }

    return res.status(200).json({ treasure });
  } catch {
    return res.status(404).json({ message: "Treasure not found" });
  }
};
