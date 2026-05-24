import { plateMiddleware } from "./plate.middleware";
import { plateService } from "./plate.service";
import { Router } from "express";

const router = Router();

router.get('/:plate', plateMiddleware, async (req, res) => {
  try {
    const response = await plateService.getPlate(req.params.plate as string);
    return res.json(response);
  } catch (error) {
    return res.status(503).json({ error: (error as Error).message });
  }
});

export const plateRoutes = router;
