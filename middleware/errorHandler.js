export default function errorHandler(err, req, res, next) {

    res.status(err.status || 500).json({ message: "Internal Server Error", error: err.message });
}