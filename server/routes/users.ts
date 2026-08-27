import { Router, Response } from 'express';
import { db } from '../db';
import { authMiddleware, adminMiddleware, AuthenticatedRequest } from '../middleware/auth';

const router = Router();

// Helper to sanitize user output
function sanitizeUser(u: any) {
  const { password, ...safe } = u;
  return safe;
}

// GET /api/users - Admin only list users
router.get('/', authMiddleware, adminMiddleware, (req: AuthenticatedRequest, res: Response) => {
  try {
    const { search, role, status } = req.query;
    let users = db.users.find();

    if (role && typeof role === 'string' && role !== 'all') {
      users = users.filter((u) => u.role === role);
    }

    if (status && typeof status === 'string' && status !== 'all') {
      users = users.filter((u) => u.status === status);
    }

    if (search && typeof search === 'string' && search.trim() !== '') {
      const q = search.toLowerCase().trim();
      users = users.filter((u) => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q) || (u.phone && u.phone.includes(q)));
    }

    return res.json({
      success: true,
      count: users.length,
      users: users.map(sanitizeUser),
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to fetch users.' });
  }
});

// GET /api/users/:id - Admin only get user
router.get('/:id', authMiddleware, adminMiddleware, (req: AuthenticatedRequest, res: Response) => {
  try {
    const user = db.users.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }
    return res.json({ success: true, user: sanitizeUser(user) });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to fetch user.' });
  }
});

// PUT /api/users/:id - Admin only update user (role, status, details)
router.put('/:id', authMiddleware, adminMiddleware, (req: AuthenticatedRequest, res: Response) => {
  try {
    const { name, role, status, phone, passportNumber, nationality } = req.body;
    const targetId = req.params.id;

    // Prevent changing master admin role to non-admin
    if (targetId === 'usr_admin' && role === 'user') {
      return res.status(400).json({ success: false, message: 'Cannot demote the primary system administrator account.' });
    }

    const updated = db.users.findByIdAndUpdate(targetId, {
      ...(name && { name }),
      ...(role && { role }),
      ...(status && { status }),
      ...(phone !== undefined && { phone }),
      ...(passportNumber !== undefined && { passportNumber }),
      ...(nationality !== undefined && { nationality }),
    });

    if (!updated) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    return res.json({
      success: true,
      message: 'User updated successfully.',
      user: sanitizeUser(updated),
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to update user.' });
  }
});

// DELETE /api/users/:id - Admin only delete user
router.delete('/:id', authMiddleware, adminMiddleware, (req: AuthenticatedRequest, res: Response) => {
  try {
    const targetId = req.params.id;
    if (targetId === 'usr_admin') {
      return res.status(400).json({ success: false, message: 'Cannot delete the primary system administrator account.' });
    }

    const deleted = db.users.findByIdAndDelete(targetId);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    return res.json({ success: true, message: 'User deleted successfully.' });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to delete user.' });
  }
});

export { router as userRoutes };
export default router;
