const axios = require('axios');

const fetchTechNews = async () => {
  try {
    const response = await axios.get('https://hacker-news.firebaseio.com/v0/topstories.json');
    const storyIds = response.data.slice(0, 30);
    const stories = await Promise.all(
      storyIds.map(id =>
        axios.get(`https://hacker-news.firebaseio.com/v0/item/${id}.json`)
      )
    );
    return stories.map(story => story.data);
  } catch (error) {
    console.error('Error fetching tech news:', error);
    throw new Error('Could not fetch news');
  }
};

module.exports = { fetchTechNews };
