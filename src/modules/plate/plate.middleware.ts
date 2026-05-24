import { Request, Response, NextFunction } from 'express';

export const plateMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const plate = req.params.plate || req.body.plate || req.query.plate;

  if (!plate) {
    return res.status(400).json({ error: JSON.stringify({ "error": "invalid_plate" }) });
  }

  const normalized = plate.toUpperCase().replace(/\s|-/g, '');
  const plateRegex = /^[A-Z]{3}[0-9][A-Z0-9][0-9]{2}$/;
  const legacyRegex = /^[A-Z]{3}[0-9]{4}$/;
  const isValid = plateRegex.test(normalized) || legacyRegex.test(normalized);

  if (!isValid) {
    return res.status(400).json({ error: JSON.stringify({ "error": "invalid_plate" }) });
  }

  req.params.plate = normalized;

  next();
}