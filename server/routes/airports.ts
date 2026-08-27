import { Router, Request, Response } from 'express';
import { db } from '../db';
import { authMiddleware, adminMiddleware, AuthenticatedRequest } from '../middleware/auth';

const router = Router();

// GET /api/airports
router.get('/', (_req: Request, res: Response) => {
  try {
    const airports = db.airports.find();
    return res.json({ success: true, airports });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to fetch airports.' });
  }
});

// GET /api/airports/:id
router.get('/:id', (req: Request, res: Response) => {
  try {
    const airport = db.airports.findById(req.params.id);
    if (!airport) {
      return res.status(404).json({ success: false, message: 'Airport not found.' });
    }
    return res.json({ success: true, airport });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to fetch airport.' });
  }
});

// POST /api/airports - Admin only
router.post('/', authMiddleware, adminMiddleware, (req: AuthenticatedRequest, res: Response) => {
  try {
    const { name, code, city, country, terminal } = req.body;
    if (!name || !code || !city || !country) {
      return res.status(400).json({ success: false, message: 'Name, code, city, and country are required.' });
    }

    const existing = db.airports.findByCode(code);
    if (existing) {
      return res.status(400).json({ success: false, message: `Airport with code ${code.toUpperCase()} already exists.` });
    }

    const newAirport = db.airports.create({
      name,
      code: code.toUpperCase().trim(),
      city,
      country,
      terminal: terminal || 'Terminal 1',
    });

    return res.status(201).json({ success: true, message: 'Airport created successfully.', airport: newAirport });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to create airport.' });
  }
});

// PUT /api/airports/:id - Admin only
router.put('/:id', authMiddleware, adminMiddleware, (req: AuthenticatedRequest, res: Response) => {
  try {
    const { name, code, city, country, terminal } = req.body;
    const updated = db.airports.findByIdAndUpdate(req.params.id, {
      ...(name && { name }),
      ...(code && { code: code.toUpperCase().trim() }),
      ...(city && { city }),
      ...(country && { country }),
      ...(terminal !== undefined && { terminal }),
    });

    if (!updated) {
      return res.status(404).json({ success: false, message: 'Airport not found.' });
    }

    return res.json({ success: true, message: 'Airport updated successfully.', airport: updated });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to update airport.' });
  }
});

// DELETE /api/airports/:id - Admin only
router.delete('/:id', authMiddleware, adminMiddleware, (req: AuthenticatedRequest, res: Response) => {
  try {
    const deleted = db.airports.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Airport not found.' });
    }
    return res.json({ success: true, message: 'Airport deleted successfully.' });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to delete airport.' });
  }
});

export { router as airportRoutes };
export default router;
