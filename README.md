Authorization using Passport.js (Express)

Project description

This project is a server application on Node.js + Express.js,
implementing session-based user authorization using Passport Local Strategy
(login via email and password).

The project was created for educational purposes to study:
• how Passport.js works
• session authorization
• cookies (httpOnly)
• route protection in Express

Technologies used
• Node.js
• Express.js
• Passport.js
• passport-local
• express-session
• bcrypt
• dotenv
• nodemon
• Thunder Client (for testing)

Functionality

Authorization
• User registration (email + password)
• Password hashing using bcrypt
• User login via Passport Local Strategy
• Session authorization via express-session

Cookies
• Cookie sid
• httpOnly: true
• sameSite: “lax”

Protected route
• The /protected route is only accessible to authorized users
• Verification is performed via ensureAuth middleware

Logout
• End of session
• Cookie clearing
• Repeated access to protected routes is prohibited

The training version uses the default session secret.
In production, it is moved to environment variables.
