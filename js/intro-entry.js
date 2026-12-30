import { DataDyneIntro } from './intro.js?v=4';
import { applyTheme, loadSavedThemeId } from './themes.js?v=2';
function bootRootIntro() {
const activeTheme = applyTheme(loadSavedThemeId(), { persist: false });
const params = new URLSearchParams(window.location.search);
const returnWarp = params.get('return') === '1';
if (returnWarp && window.history?.replaceState) {
window.history.replaceState({}, '', window.location.pathname);
}
new DataDyneIntro({
initialTheme: activeTheme,
returnWarp,
onEnter: () => {
window.location.href = 'site/';
},
});
}
if (document.readyState === 'loading') {
document.addEventListener('DOMContentLoaded', bootRootIntro, { once: true });
} else {
bootRootIntro();
}
