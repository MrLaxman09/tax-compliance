const formatDocumentMonth = (documentMonth) => {
  if (!documentMonth || !/^\d{4}-\d{2}$/.test(documentMonth)) {
    return 'the selected period';
  }

  const date = new Date(`${documentMonth}-01T00:00:00Z`);

  return new Intl.DateTimeFormat('en-IN', {
    month: 'long',
    year: 'numeric',
  }).format(date);
};

const normalizePhone = (phone) => {
  if (!phone) {
    return '';
  }

  const trimmedPhone = String(phone).trim();

  if (trimmedPhone.startsWith('+')) {
    return trimmedPhone;
  }

  const digitsOnly = trimmedPhone.replace(/\D/g, '');

  if (!digitsOnly) {
    return '';
  }

  return digitsOnly.startsWith('91') ? `+${digitsOnly}` : `+91${digitsOnly}`;
};

const postJson = async (url, payload) => {
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || 'Notification request failed');
  }
};

const sendEmailNotification = async (payload) => {
  if (!payload.email) {
    return { sent: false, channel: 'email', reason: 'missing_recipient' };
  }

  const webhookUrl = process.env.EMAIL_NOTIFICATION_WEBHOOK_URL;

  if (!webhookUrl) {
    return { sent: false, channel: 'email', reason: 'not_configured' };
  }

  await postJson(webhookUrl, {
    channel: 'email',
    subject: 'Document upload confirmation',
    ...payload,
  });

  return { sent: true, channel: 'email' };
};

const sendWhatsAppNotification = async (payload) => {
  const normalizedPhone = normalizePhone(payload.phone);

  if (!normalizedPhone) {
    return { sent: false, channel: 'whatsapp', reason: 'missing_phone' };
  }

  const twilioAccountSid = process.env.TWILIO_ACCOUNT_SID;
  const twilioAuthToken = process.env.TWILIO_AUTH_TOKEN;
  const twilioWhatsAppFrom = process.env.TWILIO_WHATSAPP_FROM;

  if (twilioAccountSid && twilioAuthToken && twilioWhatsAppFrom) {
    const formBody = new URLSearchParams({
      From: twilioWhatsAppFrom.startsWith('whatsapp:')
        ? twilioWhatsAppFrom
        : `whatsapp:${twilioWhatsAppFrom}`,
      To: `whatsapp:${normalizedPhone}`,
      Body: payload.message,
    });

    const response = await fetch(
      `https://api.twilio.com/2010-04-01/Accounts/${twilioAccountSid}/Messages.json`,
      {
        method: 'POST',
        headers: {
          Authorization: `Basic ${Buffer.from(
            `${twilioAccountSid}:${twilioAuthToken}`,
          ).toString('base64')}`,
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formBody.toString(),
      },
    );

    if (!response.ok) {
      const message = await response.text();
      throw new Error(message || 'Twilio WhatsApp request failed');
    }

    return { sent: true, channel: 'whatsapp' };
  }

  const webhookUrl = process.env.WHATSAPP_NOTIFICATION_WEBHOOK_URL;

  if (!webhookUrl) {
    return { sent: false, channel: 'whatsapp', reason: 'not_configured' };
  }

  await postJson(webhookUrl, {
    channel: 'whatsapp',
    phone: normalizedPhone,
    ...payload,
  });

  return { sent: true, channel: 'whatsapp' };
};

const settleResult = (result, fallbackChannel) => {
  if (result.status === 'fulfilled') {
    return result.value;
  }

  return {
    sent: false,
    channel: fallbackChannel,
    reason: 'delivery_failed',
    message: result.reason?.message || 'Notification delivery failed',
  };
};

exports.sendUploadConfirmation = async ({
  user,
  documents,
  category,
  documentMonth,
  notes,
  batchReference,
}) => {
  const humanReadableMonth = formatDocumentMonth(documentMonth);
  const documentCount = documents.length;
  const summaryLine =
    documentCount === 1
      ? `We received 1 file for ${category} for ${humanReadableMonth}.`
      : `We received ${documentCount} files for ${category} for ${humanReadableMonth}.`;
  const notesLine = notes
    ? `Client note: ${notes}`
    : 'No additional client notes were added.';
  const message = [
    `Hi ${user.name},`,
    summaryLine,
    notesLine,
    `Batch reference: ${batchReference}`,
    'Our team will review the upload and update the filing status in the dashboard.',
  ].join(' ');

  const basePayload = {
    name: user.name,
    email: user.email,
    phone: user.phone,
    category,
    documentMonth: humanReadableMonth,
    notes,
    batchReference,
    documentCount,
    message,
  };

  const [emailResult, whatsappResult] = await Promise.allSettled([
    sendEmailNotification(basePayload),
    sendWhatsAppNotification(basePayload),
  ]);

  return {
    email: settleResult(emailResult, 'email'),
    whatsapp: settleResult(whatsappResult, 'whatsapp'),
  };
};
