const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const { fetchTechNews } = require('../services/news');
const Article = require('../models/Article');

router.get('/technologynews', auth, async (req, res) => {
  try {
    const news = await fetchTechNews();
    res.json(news);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

router.post('/articles/save', auth, async (req, res) => {
  const { title, url } = req.body;
  try {
    const newArticle = new Article({
      title,
      url,
      user: req.user.id,
    });
    const article = await newArticle.save();
    res.json(article);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

router.get('/articles/saved', auth, async (req, res) => {
  try {
    const articles = await Article.find({ user: req.user.id });
    res.json(articles);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
