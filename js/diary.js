// js/diary.js — renders the diary from DIARY_CONFIG
(function () {
    'use strict';

    const main = document.getElementById('diary');
    if (!main || typeof DIARY_CONFIG === 'undefined') return;

    // ---- Build each day section ----
    DIARY_CONFIG.days.forEach(function (day) {
        const section = document.createElement('section');
        section.id = day.id;
        section.className = 'day-section';

        // Day header
        const header = document.createElement('div');
        header.className = 'day-header';
        header.innerHTML =
            '<span class="day-label">' + escapeHTML(day.label) + '</span>' +
            '<span class="day-date">'  + escapeHTML(day.date)  + '</span>';
        section.appendChild(header);

        // Videos or empty state
        const videos = day.videos || [];
        if (videos.length === 0) {
            const empty = document.createElement('div');
            empty.className = 'day-empty';
            empty.innerHTML = '<span class="icon">&#127916;</span>Videos to follow';
            section.appendChild(empty);
        } else {
            const grid = document.createElement('div');
            grid.className = videos.length > 1 ? 'video-grid multi' : 'video-grid';

            videos.forEach(function (clip) {
                grid.appendChild(buildCard(clip));
            });

            section.appendChild(grid);
        }

        main.appendChild(section);
    });

    // ---- Highlight active nav link on scroll ----
    const sections = document.querySelectorAll('.day-section');
    const navLinks = document.querySelectorAll('#day-nav a');

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                const id = '#' + entry.target.id;
                navLinks.forEach(function (link) {
                    link.classList.toggle('active', link.getAttribute('href') === id);
                });
            }
        });
    }, { rootMargin: '-40% 0px -55% 0px' });

    sections.forEach(function (s) { observer.observe(s); });

    // ---- Helpers ----

    function buildCard(clip) {
        const card = document.createElement('div');
        card.className = 'video-card';

        // HTML5 video — plays inline, no external player
        const video = document.createElement('video');
        video.src          = clip.src;
        video.controls     = true;
        video.playsInline  = true;   // keeps iOS inline, prevents full-screen takeover
        video.preload      = 'metadata';
        video.setAttribute('controlsList', 'nodownload');
        card.appendChild(video);

        // Optional caption area
        if (clip.title || clip.description) {
            const info = document.createElement('div');
            info.className = 'video-info';

            if (clip.title) {
                const t = document.createElement('div');
                t.className   = 'video-title';
                t.textContent = clip.title;
                info.appendChild(t);
            }
            if (clip.description) {
                const d = document.createElement('div');
                d.className   = 'video-description';
                d.textContent = clip.description;
                info.appendChild(d);
            }
            card.appendChild(info);
        }

        return card;
    }

    function escapeHTML(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }
})();
