import URL from "../models/url.model.js";
import generateShortCode from "../utils/generateShortCode.js";

const createShortURL = async (req, res) => {
    try {
        const { originalUrl } = req.body;

        // Check whether URL is provided
        if (!originalUrl) {
            return res.status(400).json({
                success: false,
                message: "Original URL is required"
            });
        }

        // Validate URL format
        try {
            const parsedURL = new URLConstructor(originalUrl);
            if (!["http:", "https:"].includes(parsedURL.protocol)) {
                throw new Error("Invalid protocol");
            }
        } catch {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid HTTP or HTTPS URL"
            });
        }

        // Generate short code
        const shortCode = generateShortCode();

        // Create short URL
        const shortUrl = `${process.env.BASE_URL}/${shortCode}`;

        // Save URL in database
        const newURL = await URL.create({
            originalUrl,
            shortCode,
            shortUrl,
            userId: req.user?._id
        });

        return res.status(201).json({
            success: true,
            message: "Short URL created successfully",
            data: newURL
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export { createShortURL };