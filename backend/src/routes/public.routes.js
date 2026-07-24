const router = require('express').Router();
const prisma = require('../config/prisma');

router.get('/pages', async (req, res) => {
  const pages = await prisma.page.findMany({
    where: { isPublished: true },
    orderBy: { navOrder: 'asc' },
    select: { id: true, slug: true, title: true, navLabel: true, navOrder: true },
  });
  res.json({ pages });
});

router.get('/pages/:slug', async (req, res) => {
  const page = await prisma.page.findFirst({
    where: { slug: req.params.slug, isPublished: true },
    include: { sections: { orderBy: { order: 'asc' } } },
  });
  if (!page) return res.status(404).json({ error: 'Page not found' });
  res.json({ page });
});

module.exports = router;