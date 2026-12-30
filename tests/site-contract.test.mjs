import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8');

test('root index serves the dataDyne OS intro without visible SHIFT+ labels, clickable :theme picker, 3D logo, SEO, and /site/ entry', async () => {
    const [rootHtml, intro, introEntry, introCss, robots, sitemap, gamesHtml] = await Promise.all([
        read('index.html'),
        read('js/intro.js'),
        read('js/intro-entry.js'),
        read('css/intro.css'),
        read('robots.txt'),
        read('sitemap.xml'),
        read('games/index.html'),
    ]);
    assert.match(rootHtml, /Content-Security-Policy/);
    assert.match(rootHtml, /script-src 'self'/);
    assert.match(rootHtml, /name="referrer"/);
    assert.match(rootHtml, /rel="modulepreload"/);
    assert.match(rootHtml, /<title>\[Skedar HUB\/\/Projects\]<\/title>/);
    assert.match(rootHtml, /application\/ld\+json/);
    assert.match(rootHtml, /property="og:title"/);
    assert.match(rootHtml, /id="intro-stage"/);
    assert.match(rootHtml, /id="intro-logo-3d"/);
    assert.match(rootHtml, /id="intro-hack-hud"/);
    assert.match(rootHtml, /id="intro-theme-btn"/);
    assert.match(rootHtml, /id="intro-theme-picker"/);
    assert.match(rootHtml, /para carregar o sistema/);
    assert.match(rootHtml, /href="site\/"[^>]*id="intro-enter-btn"/);
    assert.match(rootHtml, /https:\/\/skedar\.com\.br/);
    assert.match(rootHtml, /https:\/\/www\.linkedin\.com\/in\/skedarcorp/);
    assert.match(rootHtml, /https:\/\/github\.com\/Skedar/);
    assert.doesNotMatch(rootHtml, /SHIFT\+|neuromancer|céu sobre o porto|id="boot-confirm"|id="materialize-overlay"/i);
    assert.doesNotMatch(intro, /SHIFT\+|neuromancer|céu sobre o porto|ono-sendai|drawVirtualKeyboard|drawAlienRune/i);
    assert.match(intro, /Gh0st-1n-Th3-5h311/);
    assert.match(intro, /nextAutoHackAt/);
    assert.match(intro, /buildFrames/);
    assert.match(intro, /handleHackerTyperKey/);
    assert.match(intro, /updateThemePickerUI/);
    assert.match(intro, /PACE_PROFILES/);
    assert.match(intro, /visibilitychange/);
    assert.match(intro, /startDarkReturnWarp/);
    assert.match(intro, /drawWarpTunnel/);
    assert.match(introEntry, /window\.location\.href\s*=\s*['"]site\/['"]/);
    assert.match(introCss, /logo3dSpinY/);
    assert.match(introCss, /skedar-logo\.png/);
    assert.match(robots, /Sitemap:\s*https:\/\/skedar\.github\.io\/sitemap\.xml/);
    assert.match(sitemap, /https:\/\/skedar\.github\.io\/site\//);
    assert.match(sitemap, /https:\/\/skedar\.github\.io\/games\//);
    assert.match(gamesHtml, /\.\.soon\./);
});

test('/site/ emulates full dataDyne OS boot, macOS/Omarchy global topbar, and responsive container-query Window Manager', async () => {
    const [siteHtml, osApp, wm, osCss, hud, projectsHtml, aboutHtml, archiveHtml] = await Promise.all([
        read('site/index.html'),
        read('site/js/os-app.js'),
        read('site/js/wm.js'),
        read('site/css/os.css'),
        read('js/hud.js'),
        read('site/projects/index.html'),
        read('site/about/index.html'),
        read('site/archive/index.html'),
    ]);

    assert.match(siteHtml, /Content-Security-Policy/);
    assert.match(siteHtml, /script-src 'self'/);
    assert.match(siteHtml, /id="os-theme-btn"/);
    assert.match(siteHtml, /id="os-theme-picker"/);
    assert.ok(
        siteHtml.indexOf('id="os-theme-btn"') < siteHtml.indexOf('id="hud-uptime"'),
        ':theme button must appear to the left of UPTIME in bottom HUD bar',
    );
    assert.match(siteHtml, /id="site-logo"/);
    assert.match(
        siteHtml,
        /<span class="logo-bracket"[^>]*>\[<\/span><span class="logo-label glitch-label"[^>]*>Skedar HUB<\/span><span class="logo-cursor"[^>]*>_<\/span><span class="logo-bracket"[^>]*>\]<\/span>/,
    );
    assert.doesNotMatch(siteHtml, /class="main-nav"/);
    assert.match(siteHtml, /id="os-topbar-window"/);
    assert.match(siteHtml, /id="os-topbar-controls"/);
    assert.match(siteHtml, /data-topbar-action="minimize"/);
    assert.match(siteHtml, /data-topbar-action="maximize"/);
    assert.match(siteHtml, /data-topbar-action="close"/);
    assert.match(siteHtml, /application\/ld\+json/);

    assert.match(siteHtml, /id="os-kernel-screen"/);
    assert.match(siteHtml, /id="os-splash-screen"/);
    assert.match(siteHtml, /id="os-welcome-screen"/);
    assert.match(siteHtml, /id="os-desktop"/);
    assert.match(siteHtml, /class="os-wallpaper"/);
    assert.match(siteHtml, /id="win-terminal"/);
    assert.match(siteHtml, /id="win-projects"/);
    assert.match(siteHtml, /id="win-about"/);
    assert.match(siteHtml, /id="win-archive"/);
    assert.match(siteHtml, /id="win-calc"[^>]*data-fixed="true"/);
    assert.match(siteHtml, /id="win-mail"/);
    assert.match(siteHtml, /id="mail-captcha-input"/);
    assert.match(siteHtml, /id="mail-website"/);
    assert.ok(
        siteHtml.indexOf('id="mail-from"') < siteHtml.indexOf('class="mail-to-box"'),
        'SEU E-MAIL must appear above PARA: contato@skedar.com.br',
    );
    assert.match(siteHtml, /class="modal-top"/);
    assert.match(siteHtml, /TERMINAL\.SH/);
    assert.doesNotMatch(siteHtml, /CONSOLE\.SH/);
    assert.match(siteHtml, /PROJETOS\.EXE/);
    assert.doesNotMatch(siteHtml, /PROJETOS\.APP/);
    assert.match(siteHtml, /ARQUIVOS\.DIR/);
    assert.doesNotMatch(siteHtml, /ARQUIVO\.DIR/);
    assert.match(siteHtml, /class="os-svg-icon"/);
    assert.match(siteHtml, /data-os-action="games"/);
    assert.match(siteHtml, /CALC\.EXE/);
    assert.match(siteHtml, /MAIL\.EXE/);
    assert.match(siteHtml, /contato@skedar\.com\.br/);
    assert.match(siteHtml, /id="os-window-dock"/);
    assert.match(siteHtml, /id="terminal-path"[^>]*>shell@project:\/home\$<\/span>/);
    assert.match(siteHtml, /MEM:<\/span><span class="hud-value" id="hud-memory">/);
    assert.match(siteHtml, /FPS:<\/span><span class="hud-value" id="hud-fps">/);
    assert.match(siteHtml, /PING:<\/span><span class="hud-value" id="hud-ping">/);
    assert.match(siteHtml, /NET:<\/span><span class="hud-value" id="hud-net">/);

    assert.match(osApp, /runFullOSBootEmulation/);
    assert.match(osApp, /updateTopbarWindow/);
    assert.match(osApp, /WindowManager/);
    assert.match(osApp, /\.\.\/\?return=1/);
    assert.match(wm, /normalizeZIndices/);
    assert.match(wm, /startDrag/);
    assert.match(wm, /startResize/);
    assert.match(wm, /toggleMaximize/);
    assert.match(wm, /minimize/);
    assert.match(wm, /close/);
    assert.match(wm, /destroy/);
    assert.match(osCss, /container-type:\s*inline-size/);
    assert.match(osCss, /@container winbody/);
    assert.match(osCss, /\.os-window\.is-maximized \.os-win-titlebar/);
    assert.match(hud, /visibilitychange/);
    assert.match(hud, /AbortController/);

    assert.match(projectsHtml, /\?app=projects/);
    assert.match(aboutHtml, /\?app=about/);
    assert.match(archiveHtml, /\?app=archive/);
});

test('locks outer viewport to prevent scrollbars and keeps project categories/archive intact', async () => {
    const [siteHtml, mainCss, termCss] = await Promise.all([
        read('site/index.html'),
        read('css/main.css'),
        read('css/terminal.css'),
    ]);
    assert.match(mainCss, /body\s*\{[\s\S]*height:\s*100dvh;[\s\S]*overflow:\s*hidden[;}]/);
    assert.match(mainCss, /\.interface\.visible\s*\{[\s\S]*display:\s*grid;[\s\S]*grid-template-rows:\s*auto minmax\(0,\s*1fr\) auto[;}]/);
    assert.match(termCss, /\.terminal-output\s*\{[\s\S]*flex:\s*1;[\s\S]*min-height:\s*0[;}]/);
    assert.match(siteHtml, /<option value="app">APP<\/option>/);
    assert.match(siteHtml, /<option value="program">PROGRAMA<\/option>/);
    assert.match(siteHtml, /<option value="model-3d">MODELO 3D<\/option>/);
    assert.match(siteHtml, /<option value="design">DESIGN<\/option>/);
    assert.match(siteHtml, /id="archive-count"/);
    assert.match(siteHtml, /id="archive-grid"/);
});

test('wires the terminal module with Omarchy-style fetch and human welcome', async () => {
    const [osApp, terminal] = await Promise.all([read('site/js/os-app.js'), read('js/terminal.js')]);
    assert.match(osApp, /from\s*['"]\.\.\/\.\.\/js\/terminal\.js(?:\?[^'"]*)?['"]/);
    assert.match(terminal, /Welcome, human\./);
    assert.match(terminal, /Type \/help\. or \/h\. for the command list/);
    assert.match(terminal, /shell@project:\/home\$ auth/);
    assert.match(terminal, /this\.navigate\(['"]terminal['"]\)/);
    assert.doesNotMatch(terminal, /location\.assign/);
});

test('extends glitch effects with character scrambling and reduced-motion coverage', async () => {
    const [glitch, osApp, projects] = await Promise.all([
        read('css/glitch.css'),
        read('site/js/os-app.js'),
        read('js/projects.js'),
    ]);
    assert.match(glitch, /\.logo-container\.glitching/);
    assert.match(glitch, /\.system-glyph/);
    assert.match(glitch, /@keyframes\s+systemFault/);
    assert.match(glitch, /@keyframes\s+errorPulse/);
    assert.match(glitch, /@media\s*\(prefers-reduced-motion:\s*reduce\)[\s\S]*\.system-glyph/);
    assert.match(osApp, /createGlitchFrame/);
    assert.match(osApp, /glitchTimers/);
    assert.match(projects, /createGlitchFrame/);
});

test('keeps protected project routes out of the implementation diff surface', async () => {
    const projects = JSON.parse(await read('projects/projects.json'));
    const cyberpunkArchive = projects.projects.find((project) => project.title === 'Cyberpunk Archive');
    assert.ok(cyberpunkArchive);
    assert.equal(cyberpunkArchive.liveUrl, 'https://skedar.github.io/projects/cyberpunk-archive/');
    assert.equal(cyberpunkArchive.terminalFile, 'cyberpunk-archive.sh');
});
