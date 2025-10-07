const asyncErrorHandler = require('../middlewares/helpers/asyncErrorHandler');

const NOTES = [];
let nextIdCounter = 1;
const NOT_FOUND_MESSAGE = 'Note not found'

exports.createNote = asyncErrorHandler(async (req, res, next) => {
    const { title = '', content = '' } = req.body || {};
    const time = Date.now();
    const note = { _id: String(nextIdCounter++), title, content, createdAt: time, updatedAt: time };
    NOTES.push(note);

    res.status(201).json({ success: true, note });
});

exports.getNotes = asyncErrorHandler(async (req, res, next) => {
    res.status(200).json({ success: true, notes: NOTES });
});

exports.getSingleNoteDetails = asyncErrorHandler(async (req, res, next) => {
    const note = NOTES.find(n => n._id === req.params.id);
    if (!note) return res.status(404).json({ success: false, message: NOT_FOUND_MESSAGE });

    res.status(200).json({ success: true, note });
});

exports.updateNote = asyncErrorHandler(async (req, res, next) => {
    const index = NOTES.findIndex(n => n._id === req.params.id);
    if (index === -1) return res.status(404).json({ success: false, message: NOT_FOUND_MESSAGE });

    const { title, content } = req.body || {};
    const note = {
        ...NOTES[index],
        ...(title !== undefined ? { title: String(title) } : {}),
        ...(content !== undefined ? { content: String(content) } : {}),
        updatedAt: Date.now(),
    }
    NOTES.splice(index, 1, note);

    res.status(200).json({ success: true, note });
});

exports.deleteNote = asyncErrorHandler(async (req, res, next) => {
    const index = NOTES.findIndex(n => n._id === req.params.id);
    if (index === -1) return res.status(404).json({ success: false, message: NOT_FOUND_MESSAGE });
    NOTES.splice(index, 1);

    res.status(204).send();
});
