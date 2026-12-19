// dark-mode-init.js — завантажується в <head>, до рендеру сторінки
(function () {
    try {
        var prefersDark = window.matchMedia('(prefers-color-scheme: dark)');

        function cloudTimeMs(value) {
            if (!value) return 0;
            if (typeof value === 'number') return value;
            if (typeof value.toMillis === 'function') return value.toMillis();
            if (typeof value.seconds === 'number') return value.seconds * 1000;
            return 0;
        }

        function applyTheme(theme) {
            var isDark = false;
            if (theme === 'dark') {
                isDark = true;
                document.documentElement.classList.add('dark');
                document.documentElement.classList.remove('light');
            } else if (theme === 'light') {
                document.documentElement.classList.remove('dark');
                document.documentElement.classList.add('light');
            } else if (prefersDark.matches) {
                isDark = true;
                document.documentElement.classList.add('dark');
                document.documentElement.classList.remove('light');
            } else {
                document.documentElement.classList.remove('dark');
                document.documentElement.classList.add('light');
            }
            var themeMeta = document.querySelector('meta[name="theme-color"]');
            if (themeMeta) {
                themeMeta.setAttribute('content', isDark ? '#0d0d14' : '#ffffff');
            }
        }

        function persistThemeChoice(theme) {
            localStorage.setItem('chess_theme', theme);
            localStorage.setItem('chess_theme_ts', String(Date.now()));
            applyTheme(theme);
        }

        function applyThemeFromCloud(cloudTheme, cloudUpdatedAt) {
            if (!cloudTheme) return;
            var local = localStorage.getItem('chess_theme');
            var localTs = parseInt(localStorage.getItem('chess_theme_ts') || '0', 10);
            var cloudTs = cloudTimeMs(cloudUpdatedAt);
            if (local && localTs && (!cloudTs || localTs >= cloudTs)) {
                applyTheme(local);
                return;
            }
            localStorage.setItem('chess_theme', cloudTheme);
            if (cloudTs) localStorage.setItem('chess_theme_ts', String(cloudTs));
            applyTheme(cloudTheme);
        }

        applyTheme(localStorage.getItem('chess_theme') || 'system');

        if (prefersDark.addEventListener) {
            prefersDark.addEventListener('change', function (e) {
                var current = localStorage.getItem('chess_theme') || 'system';
                if (current === 'system') {
                    document.documentElement.classList.toggle('dark', e.matches);
                    document.documentElement.classList.toggle('light', !e.matches);
                }
            });
        }

        window.applyTheme = applyTheme;
        window.persistThemeChoice = persistThemeChoice;
        window.applyThemeFromCloud = applyThemeFromCloud;

        window.addEventListener('pageshow', function () {
            applyTheme(localStorage.getItem('chess_theme') || 'system');
        });

        window.addEventListener('storage', function (e) {
            if (e.key === 'chess_theme' || e.key === 'chess_theme_ts') {
                applyTheme(localStorage.getItem('chess_theme') || 'system');
            }
        });

        var hint = localStorage.getItem('cv_auth_hint');
        if (hint === 'user' || hint === 'admin') {
            document.documentElement.classList.add('auth-hint-in');
            if (hint === 'admin') document.documentElement.classList.add('auth-hint-admin');
        }

        window.setAuthHint = function (user, isAdmin) {
            if (user) {
                var displayName = user.displayName || (user.email ? user.email.split('@')[0] : '');
                localStorage.setItem('cv_auth_hint', isAdmin ? 'admin' : 'user');
                if (displayName) {
                    localStorage.setItem('cv_auth_name', displayName);
                }
                document.documentElement.classList.add('auth-hint-in');
                document.documentElement.classList.toggle('auth-hint-admin', !!isAdmin);
            } else {
                localStorage.removeItem('cv_auth_hint');
                localStorage.removeItem('cv_auth_name');
                document.documentElement.classList.remove('auth-hint-in', 'auth-hint-admin');
            }
        };

        window.applyHeaderAuthHintSync = function () {
            var headerEl = document.querySelector('.main-header');
            var h = localStorage.getItem('cv_auth_hint');
            var cachedName = localStorage.getItem('cv_auth_name');
            var accBtn = document.getElementById('acc-btn');
            var authTabWrap = accBtn ? accBtn.closest('.auth-tab-wrap') : null;

            if (h === 'user' || h === 'admin') {
                if (authTabWrap) authTabWrap.classList.add('logged-in');
                if (accBtn && cachedName) {
                    accBtn.textContent = '';
                    var labelSpan = document.createElement('span');
                    labelSpan.className = 'nav-text nav-text-desktop';
                    labelSpan.textContent = '👤 ' + cachedName;
                    var arrowSpan = document.createElement('span');
                    arrowSpan.className = 'nav-arrow';
                    arrowSpan.textContent = ' ▾';
                    accBtn.appendChild(labelSpan);
                    accBtn.appendChild(arrowSpan);
                }
            }
            if (headerEl && window.i18n && typeof window.i18n.translateContainer === 'function') {
                window.i18n.translateContainer(headerEl);
            }
        };

        var bootCss = document.createElement('style');
        bootCss.setAttribute('data-cv-boot', '1');
        bootCss.textContent = [
            '.main-header{opacity:1!important;visibility:visible!important;}',
            '@media(min-width:769px){html.auth-hint-in #nav-my-account{display:inline-flex!important;}html.auth-hint-admin #nav-admin-link{display:inline-flex!important;}}',
            '@media(max-width:768px){html.auth-hint-in #nav-my-account{display:flex!important;}html.auth-hint-admin #nav-admin-link{display:flex!important;}html.auth-hint-in .auth-tab-wrap{display:none!important;}}',
            'html.dark,html.dark body{background:#0d0d14!important;color:#d8d8e4;}',
            'html.dark .main-header{background:rgba(18,18,28,.95);border-bottom-color:rgba(255,255,255,.08);box-shadow:0 4px 25px rgba(0,0,0,.4);}'
        ].join('');
        document.documentElement.appendChild(bootCss);
    } catch (e) { /* silent fail */ }
})();
