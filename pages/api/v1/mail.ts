import type { NextApiRequest, NextApiResponse } from 'next'
import nodemailer from 'nodemailer'

type Data = {
	message?: string
}

function getMailBody(
	name: string,
	email: string,
	location: string,
	subject: string,
	message: string
): string {
	const date = new Date().toLocaleString('en-GB', {
		day: '2-digit',
		month: 'short',
		year: 'numeric',
		hour: '2-digit',
		minute: '2-digit',
		hour12: false,
	})
	return `
        <table
            role="presentation"
            width="100%"
            cellpadding="0"
            cellspacing="0"
            style="background-color:#f4f6f8;padding:24px 0;"
        >
            <tr>
                <td align="center">
                    <table
                        role="presentation"
                        width="600"
                        cellpadding="0"
                        cellspacing="0"
                        style="width:100%;max-width:600px;background-color:#ffffff;border-radius:8px;overflow:hidden;box-shadow:0 2px 8px rgba(16,24,40,0.06);"
                    >
                        <tr>
                            <td style="padding:20px 24px;border-bottom:1px solid #eef2f6;">
                                <table
                                    role="presentation"
                                    width="100%"
                                    cellpadding="0"
                                    cellspacing="0"
                                >
                                    <tr>
                                        <td style="font-family:Arial,Helvetica,sans-serif;font-size:18px;font-weight:700;color:#0f1724;">
                                            ${subject}
                                        </td>
                                        <td
                                            align="right"
                                            style="font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#6b7280;"
                                        >
                                            ${date}
                                        </td>
                                    </tr>
                                </table>
                            </td>
                        </tr>
                        <tr>
                            <td style="padding:24px;">
                                <table
                                    role="presentation"
                                    width="100%"
                                    cellpadding="0"
                                    cellspacing="0"
                                >
                                    <tr>
                                        <td style="font-family:Arial,Helvetica,sans-serif;font-size:14px;color:#374151;line-height:22px;padding-bottom:18px;">
                                        Below is the details of message sent by
                                        <strong>${name}</strong>.
                                        </td>
                                    </tr>
                                    <tr>
                                        <td style="padding-bottom:18px;">
                                            <table
                                                role="presentation"
                                                width="100%"
                                                cellpadding="0"
                                                cellspacing="0"
                                                style="border-radius:6px;background-color:#fbfdff;border:1px solid #eef2f6;padding:16px;"
                                            >
                                                <tr>
                                                    <td style="font-family:Arial,Helvetica,sans-serif;font-size:13px;color:#6b7280;padding-bottom:8px;">
                                                        <strong>From</strong>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td style="font-family:Arial,Helvetica,sans-serif;font-size:15px;color:#0f1724;padding-bottom:6px;">
                                                        ${name} &nbsp;•&nbsp;
                                                        <a
                                                        href="mailto:${email}"
                                                        style="color:#2563eb;text-decoration:none;"
                                                        >
                                                            ${email}
                                                        </a>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td style="font-family:Arial,Helvetica,sans-serif;font-size:13px;color:#6b7280;padding-bottom:8px;">
                                                        <strong>Location</strong>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td style="font-family:Arial,Helvetica,sans-serif;font-size:15px;color:#0f1724;">
                                                        ${location}
                                                    </td>
                                                </tr>
                                            </table>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td style="font-family:Arial,Helvetica,sans-serif;font-size:13px;color:#6b7280;padding-bottom:6px;">
                                            <strong>Message</strong>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td style="font-family:Arial,Helvetica,sans-serif;font-size:15px;color:#111827;line-height:22px;padding-bottom:20px;border-left:4px solid #eef2f6;padding-left:12px;">
                                            ${message}
                                        </td>
                                    </tr>
                                    <tr>
                                        <td align="left" style="padding-bottom:4px;">
                                            <a
                                                href="mailto:${email}?subject=Re:%20${subject}"
                                                style="display:inline-block;padding:10px 16px;border-radius:6px;text-decoration:none;font-family:Arial,Helvetica,sans-serif;font-weight:600;font-size:14px;background-color:#0ea5e9;color:#ffffff;border:1px solid #0ea5e9;"
                                            >
                                                Cevapla
                                            </a>
                                        </td>
                                    </tr>
                                </table>
                            </td>
                        </tr>
                    </table>
                </td>
            </tr>
        </table>
        `
}

export default async function handler(
	req: NextApiRequest,
	res: NextApiResponse<Data>
) {
	if (req.method !== 'POST')
		return res.status(405).json({ message: 'Only POST requests allowed' })
	// check req body contains only the required fields
	const { name, email, location, subject, message } = req.body
	if (
		Object.keys(req.body).length !== 5 ||
		!name ||
		!email ||
		!location ||
		!subject ||
		!message
	)
		return res.status(400).json({ message: 'Missing required fields' })
	// server-side input validation
	const nameValue = name.trim()
	const emailValue = email.trim()
	const locationValue = location.trim()
	const subjectValue = subject.trim()
	const messageValue = message.trim()

	const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/
	if (
		!emailPattern.test(emailValue) ||
		nameValue === '' ||
		locationValue === '' ||
		subjectValue === '' ||
		messageValue === ''
	)
		return res.status(400).json({ message: 'Invalid input' })
	try {
		// reusable transporter object using the default SMTP transport
		const transporter = nodemailer.createTransport({
			service: 'Gmail',
			auth: {
				user: process.env.EMAIL_USER,
				pass: process.env.EMAIL_PASS,
			},
		})
		// mail body
		const mailBody = getMailBody(name, email, location, subject, message)
		// email options
		const mailOptions = {
			from: email, // sender email
			to: process.env.RECEIVER_EMAIL, // receiver email
			subject: `Portfolio Contact - ${subject}`,
			html: mailBody,
		}
		// send the email
		await transporter.sendMail(mailOptions)

		// send success response
		res.status(200).json({ message: 'Email sent successfully' })
	} catch (error) {
		return res.status(500).json({ message: 'Internal server error' })
	}
}
