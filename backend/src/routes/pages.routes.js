const router = require('express').Router();
const prisma = require('../config/prisma');
const { requireAuth } = require('../middleware/auth');
const {
  createSection,
  updateSection,
  deleteSection,
} = require('../controllers/sections.controller');

router.use(requireAuth);

router.get('/', async (req, res) => {
  const pages = await prisma.page.findMany({ orderBy: { updatedAt: 'desc' } });
  res.json({ pages });
});

router.post('/', async (req, res) => {
  const page = await prisma.page.create({ data: req.body });
  res.status(201).json({ page });
});

// IMPORTANT: this route must come before '/:id' below,
// otherwise Express matches "/some-id-here" to this GET-by-id
// route pattern first and never reaches this more specific one.
router.get('/:id', async (req, res) => {
  const page = await prisma.page.findUnique({
    where: { id: req.params.id },
    include: { sections: { orderBy: { order: 'asc' } } },
  });
  if (!page) return res.status(404).json({ error: 'Page not found' });
  res.json({ page });
});

router.patch('/:id', async (req, res) => {
  const page = await prisma.page.update({ where: { id: req.params.id }, data: req.body });
  res.json({ page });
});

router.delete('/:id', async (req, res) => {
  await prisma.page.delete({ where: { id: req.params.id } });
  res.status(204).send();
});

router.post('/:pageId/sections', createSection);
router.patch('/:pageId/sections/:sectionId', updateSection);
router.delete('/:pageId/sections/:sectionId', deleteSection);

module.exports = router;