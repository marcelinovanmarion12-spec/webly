module.exports = (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ ok: false });
  const { name, email } = req.body || {};
  if (!name || !email) return res.status(400).json({ ok: false });
  console.log('WEBLY_SIGNUP', JSON.stringify({ name, email, at: new Date().toISOString() }));
  return res.status(200).json({ ok: true });
};
