import express from "express";
import nodemailer from "nodemailer";
import dotenv from "dotenv";
import helmet from "helmet";
import cors from "cors";
import rateLimit from "express-rate-limit";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 5000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/* =========================================
   SECURITY MIDDLEWARE
========================================= */

app.use(helmet());

app.use(cors({
    origin: process.env.FRONTEND_URL,
    methods: ["POST"],
    allowedHeaders: ["Content-Type"]
}));

app.use(express.json({
    limit: "10kb"
}));

/* =========================================
   SERVE PORTFOLIO FRONTEND
========================================= */

app.use("/assets", express.static(path.join(__dirname, "assets")));

app.use("/css", express.static(path.join(__dirname, "css")));

app.use("/js", express.static(path.join(__dirname, "js")));
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

/* =========================================
   RATE LIMITING
========================================= */

const contactLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
        success: false,
        message: "Too many messages. Please try again later."
    }
});

/* =========================================
   EMAIL TRANSPORTER
========================================= */

const transporter = nodemailer.createTransport({
    service: "gmail",

    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_APP_PASSWORD
    }
});

/* =========================================
   HELPER: ESCAPE HTML
========================================= */

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, (char) => {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[char];

    });

}

/* =========================================
   CONTACT API
========================================= */

app.post("/api/contact", contactLimiter, async (req, res) => {

    try {

        const {
            name,
            email,
            subject,
            message,
            website
        } = req.body;

        // Honeypot spam check
        if (website) {
            return res.status(200).json({
                success: true,
                message: "Message received."
            });
        }

        // Check required fields
        if (!name || !email || !subject || !message) {

            return res.status(400).json({
                success: false,
                message: "Please fill in all fields."
            });

        }

        // Validate field types and lengths
        if (
            typeof name !== "string" ||
            typeof email !== "string" ||
            typeof subject !== "string" ||
            typeof message !== "string" ||
            name.trim().length > 80 ||
            email.trim().length > 254 ||
            subject.trim().length > 120 ||
            message.trim().length > 5000
        ) {

            return res.status(400).json({
                success: false,
                message: "Please check your input."
            });

        }

        const cleanName = name.trim();
        const cleanEmail = email.trim();
        const cleanSubject = subject.trim();
        const cleanMessage = message.trim();

        // Basic email validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(cleanEmail)) {

            return res.status(400).json({
                success: false,
                message: "Please enter a valid email address."
            });

        }

        // Escape values before inserting into HTML
        const safeName = escapeHTML(cleanName);
        const safeEmail = escapeHTML(cleanEmail);
        const safeSubject = escapeHTML(cleanSubject);
        const safeMessage = escapeHTML(cleanMessage);

        // Send email
        await transporter.sendMail({

            from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,

            to: process.env.CONTACT_RECEIVER_EMAIL,

            replyTo: cleanEmail,

            subject: `Portfolio Inquiry: ${cleanSubject}`,

            text: `
Name: ${cleanName}

Email: ${cleanEmail}

Subject: ${cleanSubject}

Message:
${cleanMessage}
            `,

            html: `
                <h2>New Portfolio Message</h2>

                <p><strong>Name:</strong> ${safeName}</p>

                <p><strong>Email:</strong> ${safeEmail}</p>

                <p><strong>Subject:</strong> ${safeSubject}</p>

                <h3>Message:</h3>

                <p>${safeMessage.replace(/\n/g, "<br>")}</p>
            `

        });

        return res.status(200).json({
            success: true,
            message: "Your message has been sent successfully!"
        });

    } catch (error) {

        console.error("Contact API error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to send your message right now."
        });

    }

});

/* =========================================
   START SERVER
========================================= */

app.listen(PORT, () => {

    console.log(`Portfolio server running on port ${PORT}`);

});