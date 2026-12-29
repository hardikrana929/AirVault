const notFound = (req, res) => {
    res.status(404).json({
        success: false,
        message: `Route not found: ${req.originalUrl}`,
    });
};

const errorHandler = (err, req, res, next) => {
    console.error(err);

    const statusCode =
        err.statusCode || res.statusCode === 200
            ? err.statusCode || 500
            : res.statusCode;

    res.status(statusCode).json({
        success: false,
        message:
            process.env.NODE_ENV === "production"
                ? "Something went wrong"
                : err.message,
    });
};

module.exports = {
    notFound,
    errorHandler,
};