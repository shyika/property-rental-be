const express = require('express');

const {
    getNotes,
    createNote,
    getSingleNoteDetails,
    updateNote,
    deleteNote
} = require('../controllers/noteController');

const router = express.Router();

router.route('/notes')
    .post(createNote)
    .get(getNotes);

router.route('/notes/:id')
    .get(getSingleNoteDetails)
    .patch(updateNote)
    .delete(deleteNote);

module.exports = router;

