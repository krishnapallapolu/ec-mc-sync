const axios = require('axios');
const crypto = require('crypto');
require('dotenv').config();

const mailchimpApiKey = process.env.MAILCHIMP_API_KEY;
const mailchimpServerPrefix = process.env.MAILCHIMP_SERVER_PREFIX;
const mailchimpListId = process.env.MAILCHIMP_LIST_ID;

const mailchimpApi = axios.create({
  baseURL: `https://${mailchimpServerPrefix}.api.mailchimp.com/3.0/`,
  auth: {
    username: 'anystring',
    password: mailchimpApiKey,
  },
});

const getAudienceMembers = async () => {
  try {
    const response = await mailchimpApi.get(`/lists/${mailchimpListId}/members?count=1000`);
    return response.data.members;
  } catch (error) {
    console.error('Error fetching Mailchimp members:', error.response?.data || error.message);
    throw new Error('Failed to fetch Mailchimp members');
  }
};

const addOrUpdateMember = async (member) => {
  const { email_address, merge_fields, status } = member;
  const subscriberHash = crypto.createHash('md5').update(email_address.toLowerCase()).digest('hex');

  try {
    const response = await mailchimpApi.put(`/lists/${mailchimpListId}/members/${subscriberHash}`, {
      email_address,
      status_if_new: 'subscribed',
      merge_fields,
      status,
    });
    return response.data;
  } catch (error) {
    console.error('Error adding or updating Mailchimp member:', error.response?.data || error.message);
    throw new Error('Failed to add or update Mailchimp member');
  }
};

module.exports = {
  getAudienceMembers,
  addOrUpdateMember,
};
