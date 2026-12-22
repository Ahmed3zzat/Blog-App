
export const signUp = (otp: string) => `<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />

    <title>Verify Your Email - Blog App</title>

    <style>
        * {
            box-sizing: border-box;
        }

        body {
            margin: 0;
            padding: 0;
            background-color: #f1f5f9;
            font-family: Arial, Helvetica, sans-serif;
            color: #1e293b;
        }

        .email-wrapper {
            width: 100%;
            padding: 40px 20px;
        }

        .email-container {
            max-width: 600px;
            margin: 0 auto;
            background-color: #ffffff;
            border-radius: 18px;
            overflow: hidden;
            box-shadow: 0 10px 35px rgba(15, 23, 42, 0.08);
        }

        .header {
            background-color: #172554;
            background-image: linear-gradient(135deg, #172554, #1e3a5f);
            padding: 40px 30px;
            text-align: center;
            color: #ffffff;
        }

        .logo {
            margin: 0 0 10px;
            font-size: 32px;
            font-weight: 700;
            letter-spacing: -1px;
        }

        .logo span {
            color: #2dd4bf;
        }

        .header-text {
            margin: 0;
            font-size: 15px;
            line-height: 1.6;
            color: #cbd5e1;
        }

        .content {
            padding: 40px 35px;
        }

        .title {
            margin: 0 0 20px;
            font-size: 26px;
            line-height: 1.4;
            color: #0f172a;
        }

        .text {
            margin: 0 0 18px;
            font-size: 15px;
            line-height: 1.8;
            color: #64748b;
        }

        .text strong {
            color: #334155;
        }

        .otp-box {
            margin: 30px 0;
            padding: 28px 20px;
            background-color: #f0fdfa;
            border: 1px solid #99f6e4;
            border-radius: 14px;
            text-align: center;
        }

        .otp-label {
            margin: 0 0 14px;
            font-size: 14px;
            font-weight: 600;
            color: #475569;
        }

        .otp {
            margin: 0;
            font-size: 36px;
            font-weight: 700;
            letter-spacing: 10px;
            color: #0f766e;
            direction: ltr;
        }

        .expiry {
            margin: 15px 0 0;
            font-size: 13px;
            color: #64748b;
        }

        .expiry strong {
            color: #0f766e;
        }

        .warning {
            margin-top: 25px;
            padding: 16px 18px;
            background-color: #fff7ed;
            border-left: 4px solid #f59e0b;
            border-radius: 6px;
            color: #9a3412;
            font-size: 13px;
            line-height: 1.7;
        }

        .warning strong {
            color: #7c2d12;
        }

        .footer {
            padding: 25px 30px;
            background-color: #f8fafc;
            text-align: center;
            border-top: 1px solid #e2e8f0;
        }

        .footer-text {
            margin: 0 0 8px;
            font-size: 12px;
            line-height: 1.6;
            color: #94a3b8;
        }

        .footer-text:last-child {
            margin-bottom: 0;
        }

        @media only screen and (max-width: 600px) {
            .email-wrapper {
                padding: 20px 10px;
            }

            .content {
                padding: 30px 20px;
            }

            .header {
                padding: 32px 20px;
            }

            .title {
                font-size: 23px;
            }

            .otp {
                font-size: 30px;
                letter-spacing: 7px;
            }
        }
    </style>
</head>

<body>

    <div class="email-wrapper">
        <div class="email-container">

            <div class="header">
                <h1 class="logo">Blog<span>App.</span></h1>

                <p class="header-text">
                    Your space to share ideas and stories.
                </p>
            </div>

            <div class="content">

                <h2 class="title">
                    Welcome aboard! 👋
                </h2>

                <p class="text">
                    Thank you for joining <strong>Blog App</strong>.
                    We're excited to have you as part of our community.
                </p>

                <p class="text">
                    Just one more step! Use the verification code below
                    to confirm your email address and activate your account.
                </p>

                <div class="otp-box">

                    <p class="otp-label">
                        YOUR VERIFICATION CODE
                    </p>

                    <p class="otp">
                        ${otp}
                    </p>

                    <p class="expiry">
                        This code expires in <strong>5 minutes</strong>.
                    </p>

                </div>

                <div class="warning">
                    <strong>Security notice:</strong>
                    If you didn't create an account with Blog App,
                    you can safely ignore this email.
                    Never share your verification code with anyone.
                </div>

            </div>

            <div class="footer">

                <p class="footer-text">
                    &copy; ${new Date().getFullYear()} Blog App. All rights reserved.
                </p>

                <p class="footer-text">
                    This is an automated email. Please do not reply to this message.
                </p>

            </div>

        </div>
    </div>

</body>

</html>`;
