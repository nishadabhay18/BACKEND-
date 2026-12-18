import passport from 'passport' // Handles Google authentication.
import { Strategy as GoogleStrategy } from 'passport-google-oauth20'


// Configure Passport to use Google OAuth 2.0 strategy
passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: '/auth/google/callback',
}, (accessToken, refreshToken, profile, done) => {
    // Here, you would typically find or create a user in your database
    // For this example, we'll just return the profile
    try {
        return done(null, profile);
    } catch (err) {
        return done(err);
    }
}));

export default passport
