const prisma = require('../config/prisma');

const createSection = async (req, res) => {
  const { pageId } = req.params;
  const { title, order, blocks } = req.body;

  const page = await prisma.page.findUnique({ where: { id: pageId } });
  if (!page) return res.status(404).json({ error: 'Page not found' });

  const maxOrder = await prisma.section.aggregate({
    where: { pageId },
    _max: { order: true },
  });

  const section = await prisma.section.create({
    data: {
      pageId,
      title: title || null,
      order: order ?? (maxOrder._max.order ?? -1) + 1,
      blocks: blocks ?? [],
    },
  });
  res.status(201).json({ section });
};

const updateSection = async (req, res) => {
  const { sectionId } = req.params;
  const { title, order, blocks } = req.body;

  const section = await prisma.section.update({
    where: { id: sectionId },
    data: {
      ...(title !== undefined && { title }),
      ...(order !== undefined && { order }),
      ...(blocks !== undefined && { blocks }),
    },
  });
  res.json({ section });
};

const deleteSection = async (req, res) => {
  await prisma.section.delete({ where: { id: req.params.sectionId } });
  res.status(204).send();
};

module.exports = { createSection, updateSection, deleteSection };