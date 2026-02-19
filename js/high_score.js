/**
 * Digital Snack Arcade - High Score Module
 * 
 * Usage:
 * 1. Import this file in your game's HTML or JS.
 * 2. Call `HighScoreModule.submitScore(gameName, score)` when the game ends.
 */

const HighScoreModule = (function() {
    
    // --- CONFIGURATION (User to fill these) ---
    const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/FORM_ID/formResponse"; 
    
    // Field IDs from the pre-filled Google Form link
    const FIELD_UID = "entry.ENTRY_ID_UID";
    const FIELD_GAME = "entry.ENTRY_ID_GAME";
    const FIELD_SCORE = "entry.ENTRY_ID_SCORE";

    
    /**
     * Extracts the UID from the current page's URL query parameters.
     * @returns {string|null} The UID string, or null if not found.
     */
    function getUID() {
        const params = new URLSearchParams(window.location.search);
        return params.get('uid');
    }

    /**
     * Submits the score to the Google Sheet via Form.
     * @param {string} gameName - The name of the game (e.g., 'Tetris').
     * @param {number} score - The player's score.
     * @returns {Promise<boolean>} - True if request sent (no-cors mode doesn't allow reading response).
     */
    async function submitScore(gameName, score) {
        const uid = getUID();

        if (!uid) {
            console.warn("HighScoreModule: No UID found in URL. Score not submitted.");
            return false;
        }

        const formData = new FormData();
        formData.append(FIELD_UID, uid);
        formData.append(FIELD_GAME, gameName);
        formData.append(FIELD_SCORE, score);

        try {
            // Using 'no-cors' mode because Google Forms doesn't support CORS for direct submissions.
            // This means we won't get a readable response (status 0), but the data IS sent.
            await fetch(GOOGLE_FORM_URL, {
                method: 'POST',
                mode: 'no-cors',
                body: formData
            });

            console.log(`HighScoreModule: Score submitted for ${uid} in ${gameName}: ${score}`);
            return true;
        } catch (error) {
            console.error("HighScoreModule: Error submitting score", error);
            return false;
        }
    }

    // Public API
    return {
        submitScore,
        getUID
    };

})();

// Export for module systems (optional, but good practice)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = HighScoreModule;
}
