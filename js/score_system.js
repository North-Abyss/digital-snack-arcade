/**
 * Digital Snack Arcade - Universal Score System
 * 
 * Strategy: Image Pixel Beacon (GET Request)
 * This avoids CORS preflight checks that block standard fetch/XHR to Google Forms.
 */

(function () {
    // --- CONFIGURATION ---
    const CONFIG = {
        FORM_ID: "FORM_ID",          // REPLACE THIS
        ENTRY_UID: "ENTRY_UID",      // REPLACE THIS
        ENTRY_GAME: "ENTRY_GAME",    // REPLACE THIS
        ENTRY_SCORE: "ENTRY_SCORE"   // REPLACE THIS
    };

    /**
     * Submits a high score to Google Forms using a hidden image request.
     * @param {number} score - The numeric score to submit.
     */
    window.submitHighScore = function (score) {
        // 1. Get UID from URL
        const params = new URLSearchParams(window.location.search);
        const uid = params.get('uid') || 'GUEST';

        // 2. Get Game Name from Folder URL (e.g. /tetris/index.html -> tetris)
        const pathParts = window.location.pathname.split('/');
        // Assuming structure: .../game_name/index.html
        // We take the parent folder name.
        let gameName = pathParts[pathParts.length - 2];
        if (!gameName || gameName === 'digital-snack-arcade') gameName = 'unknown_game';

        console.log(`[ScoreSystem] Submitting: UID=${uid}, Game=${gameName}, Score=${score}`);

        // 3. Construct Google Form URL
        // https://docs.google.com/forms/d/e/{FORM_ID}/formResponse?entry.{UID}={uid}&entry.{GAME}={game}&entry.{SCORE}={score}&submit=Submit
        const baseUrl = `https://docs.google.com/forms/d/e/${CONFIG.FORM_ID}/formResponse`;
        const query = [
            `entry.${CONFIG.ENTRY_UID}=${encodeURIComponent(uid)}`,
            `entry.${CONFIG.ENTRY_GAME}=${encodeURIComponent(gameName)}`,
            `entry.${CONFIG.ENTRY_SCORE}=${encodeURIComponent(score)}`,
            `submit=Submit`
        ].join('&');

        const fullUrl = `${baseUrl}?${query}`;

        // 4. Fire and Forget (Image Beacon)
        const pixel = new Image();
        pixel.src = fullUrl;

        // Optional: Feedback (though we can't reliably know if it succeeded due to CORS opaque response)
        pixel.onload = () => console.log("[ScoreSystem] Pixel loaded (Success likely).");
        pixel.onerror = () => console.log("[ScoreSystem] Pixel error (might be normal for CORS-blocked response).");

        alert(`High Score Submitted!\nPlayer: ${uid}\nGame: ${gameName}\nScore: ${score}`);
    };

    console.log("[ScoreSystem] Loaded. Call submitHighScore(999) to test.");

})();
