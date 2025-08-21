const { fetchContacts, fetchAccessToken } = require('./eventsair');
const { getAudienceMembers, addOrUpdateMember } = require('./mailchimp');

const syncEventsAirToMailchimp = async (eventId) => {
  const token = await fetchAccessToken();
  const eventsAirContacts = await fetchContacts(token, eventId);
  const mailchimpMembers = await getAudienceMembers();

  const mailchimpMemberEmails = new Set(mailchimpMembers.map(m => m.email_address));

  for (const contact of eventsAirContacts) {
    if (!mailchimpMemberEmails.has(contact.primaryEmail)) {
      console.log(`Adding contact ${contact.primaryEmail} to Mailchimp`);
      await addOrUpdateMember({
        email_address: contact.primaryEmail,
        status: 'subscribed',
        merge_fields: {
          FNAME: contact.firstName,
          LNAME: contact.lastName,
        },
      });
    }
  }
};

const syncMailchimpToEventsAir = async (eventId) => {
  // Note: The EventsAir API does not currently support adding or updating contacts.
  // This function is a placeholder for when that functionality becomes available.
  console.log('Syncing from Mailchimp to EventsAir is not yet supported by the EventsAir API.');
  return Promise.resolve();
};

module.exports = {
  syncEventsAirToMailchimp,
  syncMailchimpToEventsAir,
};
