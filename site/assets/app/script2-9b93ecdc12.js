
        // Installation en application sur l'écran d'accueil
        (function () {
            const icon = "/assets/app/img-e834a23005.png";
            if (location.protocol.startsWith('http')) {
                const url = location.origin + location.pathname;
                const manifest = {
                    name: 'EVG de Thomas', short_name: 'EVG Thomas', id: url, start_url: url,
                    scope: location.origin + '/', display: 'standalone',
                    background_color: '#090714', theme_color: '#090714',
                    icons: [{ src: icon, sizes: '512x512', type: 'image/png' }]
                };
                const link = document.createElement('link');
                link.rel = 'manifest';
                link.href = URL.createObjectURL(new Blob([JSON.stringify(manifest)], { type: 'application/manifest+json' }));
                document.head.appendChild(link);
            }
            let deferred = null;
            window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; });
            window.installApp = async function () {
                if (deferred) {
                    const p = deferred; deferred = null;
                    p.prompt();
                    return;
                }
                const ua = navigator.userAgent;
                const ios = /iPhone|iPad|iPod/.test(ua) || (/Mac/.test(ua) && navigator.maxTouchPoints > 1);
                const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
                const steps = standalone ? ['C’est bon, tu es déjà dans l’appli 😎']
                    : ios ? ['Ouvre ce site dans Safari', 'Appuie sur Partager (le carré avec la flèche)', '« Sur l’écran d’accueil » puis « Ajouter »']
                    : ['Ouvre ce site dans Chrome (pas depuis WhatsApp)', 'Appuie sur ⋮ en haut à droite', '« Ajouter à l’écran d’accueil » puis « Installer »'];
                const box = document.createElement('div');
                box.id = 'installModal';
                box.style.cssText = 'position:fixed;inset:0;z-index:60;background:rgba(6,4,14,.88);display:flex;align-items:center;justify-content:center;padding:20px';
                box.innerHTML = '<div style="max-width:340px;width:100%;background:#130f26;border:1px solid rgba(255,42,133,.5);border-radius:22px;padding:20px;color:#fff"><h3 style="font-size:24px;margin-bottom:14px">📲 Installer l’appli</h3><ol style="display:grid;gap:10px;font-size:14px"></ol><button type="button" style="margin-top:18px;width:100%;padding:12px;border-radius:14px;background:#ff2a85;font-weight:800">OK</button></div>';
                steps.forEach((t, i) => {
                    const li = document.createElement('li');
                    li.textContent = (steps.length > 1 ? (i + 1) + '. ' : '') + t;
                    box.querySelector('ol').appendChild(li);
                });
                box.onclick = e => { if (e.target === box || e.target.tagName === 'BUTTON') box.remove(); };
                document.body.appendChild(box);
            };
        })();
    