// Main JavaScript File for Real Madrid Schedule
(function() {
    'use strict';

    // Get current date
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // DOM Elements
    let matchesContainer;
    let nextMatchSection;
    let filterButtons;
    let currentFilter = 'all';

    // Initialize when DOM is loaded
    document.addEventListener('DOMContentLoaded', function() {
        initializeElements();
        renderMatches();
        setupEventListeners();
        addScrollToTop();
    });

    // Initialize DOM elements
    function initializeElements() {
        matchesContainer = document.getElementById('matchesContainer');
        nextMatchSection = document.getElementById('nextMatch');
        filterButtons = document.querySelectorAll('.filter-btn');
    }

    // Setup event listeners
    function setupEventListeners() {
        // Filter buttons
        filterButtons.forEach(btn => {
            btn.addEventListener('click', function() {
                filterButtons.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                currentFilter = this.dataset.filter;
                renderMatches();
            });
        });
    }

    // Parse date string to Date object
    function parseMatchDate(dateStr) {
        const parts = dateStr.split('-');
        return new Date(parts[0], parts[1] - 1, parts[2]);
    }

    // Check if match is past
    function isMatchPast(matchDate) {
        const mDate = parseMatchDate(matchDate);
        return mDate < today;
    }

    // Check if match is next
    function isNextMatch(match, index, allMatches) {
        const matchDate = parseMatchDate(match.date);
        
        // If match is in the past, it's not next
        if (matchDate < today) return false;
        
        // Find the first future match
        for (let i = 0; i < allMatches.length; i++) {
            const mDate = parseMatchDate(allMatches[i].date);
            if (mDate >= today) {
                return i === index;
            }
        }
        return false;
    }

    // Format date for display
    function formatDate(dateStr) {
        const date = parseMatchDate(dateStr);
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        return date.toLocaleDateString('ar-SA', options);
    }

    // Get match badge HTML
    function getMatchBadge(matchType) {
        if (matchType === 'clasico') {
            return '<span class="match-badge-small">الكلاسيكو</span>';
        }
        if (matchType === 'derby') {
            return '<span class="match-badge-small">ديربي مدريد</span>';
        }
        return '';
    }

    // Render next match section
    function renderNextMatch(match) {
        if (!match) {
            nextMatchSection.style.display = 'none';
            return;
        }

        nextMatchSection.style.display = 'block';
        const nextMatchContent = nextMatchSection.querySelector('.next-match-content');
        
        nextMatchContent.innerHTML = `
            <div class="match-item next-match ${match.location}">
                <div class="match-round">الجولة ${match.round}</div>
                <div class="match-details">
                    <div class="match-opponent">
                        ${match.opponent}
                        ${getMatchBadge(match.matchType)}
                    </div>
                    <div class="match-date-time">
                        <i class="fas fa-calendar"></i>
                        ${formatDate(match.date)}
                        ${match.time !== 'يُحدد' ? ` - ${match.time}` : ' - التوقيت يُحدد لاحقًا'}
                    </div>
                </div>
                <div class="match-location">
                    <i class="fas fa-${match.location === 'home' ? 'home' : 'plane'}"></i>
                    ${match.venue}
                </div>
            </div>
        `;
    }

    // Render single match
    function renderMatch(match, isNext, isPast) {
        const matchClasses = [
            'match-item',
            match.location,
            isNext ? 'next-match' : '',
            isPast ? 'past' : ''
        ].filter(Boolean).join(' ');

        return `
            <div class="${matchClasses}" data-location="${match.location}" data-date="${match.date}">
                <div class="match-round">الجولة ${match.round}</div>
                <div class="match-details">
                    <div class="match-opponent">
                        ${match.opponent}
                        ${getMatchBadge(match.matchType)}
                    </div>
                    <div class="match-date-time">
                        <i class="fas fa-calendar"></i>
                        ${formatDate(match.date)}
                        ${match.time !== 'يُحدد' ? ` - ${match.time}` : ''}
                    </div>
                </div>
                <div class="match-location">
                    <i class="fas fa-${match.location === 'home' ? 'home' : 'plane'}"></i>
                    ${match.venue}
                </div>
            </div>
        `;
    }

    // Filter matches based on current filter
    function filterMatches(matches) {
        switch(currentFilter) {
            case 'upcoming':
                return matches.filter(m => !isMatchPast(m.date));
            case 'home':
                return matches.filter(m => m.location === 'home');
            case 'away':
                return matches.filter(m => m.location === 'away');
            default:
                return matches;
        }
    }

    // Render all matches
    function renderMatches() {
        if (!matchesContainer) return;
        
        // Show loading
        matchesContainer.innerHTML = '<div class="loading"><i class="fas fa-spinner"></i></div>';
        
        // Simulate loading for better UX
        setTimeout(() => {
            let html = '';
            let currentMonth = '';
            let nextMatch = null;
            let nextMatchFound = false;
            
            // Filter matches based on current filter
            const filteredMatches = filterMatches(matchesData);
            
            filteredMatches.forEach((match, index) => {
                const isPast = isMatchPast(match.date);
                const isNext = !nextMatchFound && isNextMatch(match, matchesData.indexOf(match), matchesData);
                
                if (isNext) {
                    nextMatch = match;
                    nextMatchFound = true;
                }
                
                // Skip past matches if filter is 'upcoming'
                if (currentFilter === 'upcoming' && isPast) {
                    return;
                }
                
                // Create month section if needed
                if (match.month !== currentMonth) {
                    if (currentMonth !== '') {
                        html += '</div></div>'; // Close previous month section
                    }
                    currentMonth = match.month;
                    html += `
                        <div class="month-section">
                            <div class="month-header">
                                <i class="fas fa-calendar-alt"></i>
                                ${currentMonth}
                            </div>
                            <div class="month-matches">
                    `;
                }
                
                html += renderMatch(match, isNext, isPast);
            });
            
            // Close last month section
            if (html !== '') {
                html += '</div></div>';
            }
            
            // Update DOM
            matchesContainer.innerHTML = html || '<div class="no-matches">لا توجد مباريات</div>';
            
            // Render next match section
            renderNextMatch(nextMatch);
            
            // Auto-hide past matches only if showing all matches
            if (currentFilter === 'all') {
                hidePastMatches();
            }
        }, 300);
    }

    // Hide past matches
    function hidePastMatches() {
        const pastMatches = document.querySelectorAll('.match-item.past');
        pastMatches.forEach(match => {
            match.style.display = 'none';
        });
    }

    // Add scroll to top button
    function addScrollToTop() {
        const scrollBtn = document.createElement('div');
        scrollBtn.className = 'scroll-top';
        scrollBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
        scrollBtn.style.display = 'none';
        document.body.appendChild(scrollBtn);
        
        // Show/hide on scroll
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                scrollBtn.style.display = 'flex';
            } else {
                scrollBtn.style.display = 'none';
            }
        });
        
        // Scroll to top on click
        scrollBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Auto-refresh matches display every minute (to update "next match" status)
    setInterval(() => {
        const newToday = new Date();
        newToday.setHours(0, 0, 0, 0);
        
        // If date changed, re-render matches
        if (newToday.getTime() !== today.getTime()) {
            today.setTime(newToday.getTime());
            renderMatches();
        }
    }, 60000); // Check every minute

})();