// src/lib/authUtils.js

/**
 * Mocks the sign-in process. In a real application, this would call 
 * Firebase, an external API, or another authentication service.
 * @param {string} email - The user's email.
 * @param {string} password - The user's password.
 * @returns {Promise<boolean>} - True if sign-in is successful.
 */
export const mockSignIn = async (email, password) => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Simple mock check:
    // In a real app, you would check credentials against a database.
    if (email && password) { 
        console.log(`Login successful for user: ${email}`);
        return true;
    } else {
        console.error("Login failed: Invalid credentials.");
        return false;
    }
};
