import { Request, Response, NextFunction } from "express";

export const validateTreasure = (req: Request, res: Response, next: NextFunction): void => {
  const { name, category, value } = req.body;
  const validName = typeof name === "string" && name.trim().length > 0;
  const validCategory = typeof category === "string" && category.trim().length > 0;
  const validValue = typeof value === "number" && Number.isFinite(value);

  if (!validName || !validCategory || !validValue) {
    res.status(400).json({ message: "Invalid treasure data" });
    return;
  }

  next();
};
