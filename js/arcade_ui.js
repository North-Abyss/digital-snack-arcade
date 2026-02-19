(function () {
    // 1. Get UID
    const params = new URLSearchParams(window.location.search);
    const uid = params.get('uid') || 'GUEST';

    // 2. Inject Styles
    const style = document.createElement('style');
    style.textContent = `
        #arcade-ui-bar {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 40px;
            background: #111;
            border-bottom: 2px solid #e91e63;
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 0 10px;
            z-index: 99999;
            box-shadow: 0 0 10px #e91e63;
            font-family: 'Courier New', monospace;
            box-sizing: border-box;
        }
        #arcade-ui-bar a {
            color: #0ff;
            text-decoration: none;
            font-weight: bold;
            font-size: 14px;
            text-transform: uppercase;
        }
        #arcade-ui-bar span {
            color: #ff0;
            font-size: 12px;
        }
        /* Push body down so bar doesn't cover game */
        body {
            margin-top: 40px !important;
        }
    `;
    document.head.appendChild(style);

    // 3. Inject HTML
    const bar = document.createElement('div');
    bar.id = 'arcade-ui-bar';
    bar.innerHTML = `
        <a href="../index.html?uid=${encodeURIComponent(uid)}">⬅ LOBBY</a>
        <span>PLAYER: ${uid}</span>
    `;
    document.body.insertBefore(bar, document.body.firstChild);

    // 4. Mobile Fixes
    // Ensure viewport is set to prevent zooming if not already
    if (!document.querySelector("meta[name=viewport]")) {
        const meta = document.createElement('meta');
        meta.name = "viewport";
        meta.content = "width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no";
        document.head.appendChild(meta);
    }
})();
