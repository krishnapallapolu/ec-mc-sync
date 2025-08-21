const express = require('express');
const router = express.Router();
const { syncEventsAirToMailchimp, syncMailchimpToEventsAir } = require('../services/sync');

router.post('/sync/eventsair-to-mailchimp/:eventId', async (req, res) => {
  try {
    await syncEventsAirToMailchimp(req.params.eventId);
    res.status(200).json({ message: 'Sync from EventsAir to Mailchimp completed successfully.' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/sync/mailchimp-to-eventsair/:eventId', async (req, res) => {
  try {
    await syncMailchimpToEventsAir(req.params.eventId);
    res.status(200).json({ message: 'Sync from Mailchimp to EventsAir is not yet supported.' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
