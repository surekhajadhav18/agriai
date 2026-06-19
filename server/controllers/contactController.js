import Contact from '../models/Contact.js';

export async function createContact(req, res) {
  const contact = await Contact.create(req.body);
  res.status(201).json({ contact });
}

export async function listContacts(req, res) {
  const contacts = await Contact.find().sort({ createdAt: -1 });
  res.json({ contacts });
}

export async function updateContact(req, res) {
  const contact = await Contact.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json({ contact });
}
