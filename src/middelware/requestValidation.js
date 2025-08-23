const validateBody = (schema) => {
    return (req, res, next) => {
        const result = schema.validate(req.body);
        if (result.error) {
            console.error('Validation error :', result.error.details);
            return res.status(400).json({ message: 'Invalid request body' });
        }
        next();
    }
}

module.exports = {validateBody};