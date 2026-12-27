import mongoose from "mongoose";

const clickSchema = new mongoose.Schema(
    {
        urlId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "URL",
            required: true,
            index: true
        },

        clickedAt: {
            type: Date,
            default: Date.now
        },

        ipAddress: {
            type: String,
            default: null
        },

        userAgent: {
            type: String,
            default: null
        },

        browser: {
            type: String,
            default: "Unknown"
        },

        os: {
            type: String,
            default: "Unknown"
        },

        device: {
            type: String,
            default: "Unknown"
        },

        referrer: {
            type: String,
            default: "Direct"
        },

        country: {
            type: String,
            default: "Unknown"
        }
    },
    {
        timestamps: true
    }
);

const Click = mongoose.model("Click", clickSchema);

export default Click;