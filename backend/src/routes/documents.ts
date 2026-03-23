import { Router, Response, NextFunction } from 'express';
import { authenticate, AuthRequest } from '../middleware/auth';
import { DocumentModel } from '../models/Document';

const router = Router();

router.use(authenticate);

router.get('/:projectId', async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const docs = await DocumentModel.find({ projectId: req.params.projectId });
    res.json({ success: true, data: docs });
  } catch (error) {
    next(error);
  }
});

router.put('/:projectId/:docId', async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const doc = await DocumentModel.findByIdAndUpdate(
      req.params.docId,
      { content: (req.body as { content: string }).content },
      { new: true }
    );
    if (!doc) { res.status(404).json({ success: false, message: 'Document not found' }); return; }
    res.json({ success: true, data: doc });
  } catch (error) {
    next(error);
  }
});

export default router;
