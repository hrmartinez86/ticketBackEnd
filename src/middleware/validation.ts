import { body, validationResult } from 'express-validator';

const ticketValidationRules = () => {
    return [
        body('title').isString().notEmpty().withMessage('Title is required'),
        body('description').isString().notEmpty().withMessage('Description is required'),
        body('status').isIn(['open', 'in-progress', 'closed']).withMessage('Status must be one of: open, in-progress, closed'),
    ];
};

const validate = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    next();
};

export { ticketValidationRules, validate };