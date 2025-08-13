// Datos de ejemplo para la aplicación
const mockData = {
    users: [
        { username: 'admin', password: 'admin123', name: 'Administrador' },
        { username: 'user', password: 'user123', name: 'Usuario' }
    ],
    teams: [
        {
            id: 1,
            name: 'Real Madrid',
            shortName: 'RMA',
            color: '#00529F',
            logo: 'RMA',
            stats: { wins: 25, draws: 8, losses: 5, goalsFor: 78, goalsAgainst: 32 }
        },
        {
            id: 2,
            name: 'Barcelona',
            shortName: 'BAR',
            color: '#A50044',
            logo: 'BAR',
            stats: { wins: 23, draws: 10, losses: 5, goalsFor: 72, goalsAgainst: 35 }
        },
        {
            id: 3,
            name: 'Atlético Madrid',
            shortName: 'ATM',
            color: '#DA291C',
            logo: 'ATM',
            stats: { wins: 20, draws: 12, losses: 6, goalsFor: 65, goalsAgainst: 38 }
        },
        {
            id: 4,
            name: 'Sevilla',
            shortName: 'SEV',
            color: '#FF6B35',
            logo: 'SEV',
            stats: { wins: 18, draws: 9, losses: 11, goalsFor: 58, goalsAgainst: 42 }
        },
        {
            id: 5,
            name: 'Valencia',
            shortName: 'VAL',
            color: '#FF6B35',
            logo: 'VAL',
            stats: { wins: 16, draws: 11, losses: 11, goalsFor: 52, goalsAgainst: 45 }
        },
        {
            id: 6,
            name: 'Villarreal',
            shortName: 'VIL',
            color: '#FFD700',
            logo: 'VIL',
            stats: { wins: 15, draws: 12, losses: 11, goalsFor: 48, goalsAgainst: 47 }
        }
    ],
    players: [
        // Real Madrid
        { id: 1, name: 'Vinícius Júnior', position: 'Delantero', number: 7, teamId: 1, stats: { goals: 18, assists: 12, yellowCards: 3, redCards: 0, fouls: 15 } },
        { id: 2, name: 'Jude Bellingham', position: 'Centrocampista', number: 5, teamId: 1, stats: { goals: 15, assists: 8, yellowCards: 4, redCards: 0, fouls: 22 } },
        { id: 3, name: 'Thibaut Courtois', position: 'Portero', number: 1, teamId: 1, stats: { goals: 0, assists: 0, yellowCards: 1, redCards: 0, fouls: 2 } },
        { id: 4, name: 'Antonio Rüdiger', position: 'Defensa', number: 22, teamId: 1, stats: { goals: 2, assists: 1, yellowCards: 6, redCards: 0, fouls: 28 } },
        
        // Barcelona
        { id: 5, name: 'Robert Lewandowski', position: 'Delantero', number: 9, teamId: 2, stats: { goals: 20, assists: 6, yellowCards: 2, redCards: 0, fouls: 18 } },
        { id: 6, name: 'Frenkie de Jong', position: 'Centrocampista', number: 21, teamId: 2, stats: { goals: 8, assists: 15, yellowCards: 5, redCards: 0, fouls: 25 } },
        { id: 7, name: 'Marc-André ter Stegen', position: 'Portero', number: 1, teamId: 2, stats: { goals: 0, assists: 0, yellowCards: 0, redCards: 0, fouls: 1 } },
        { id: 8, name: 'Ronald Araújo', position: 'Defensa', number: 4, teamId: 2, stats: { goals: 3, assists: 2, yellowCards: 7, redCards: 1, fouls: 32 } },
        
        // Atlético Madrid
        { id: 9, name: 'Antoine Griezmann', position: 'Delantero', number: 7, teamId: 3, stats: { goals: 16, assists: 10, yellowCards: 4, redCards: 0, fouls: 20 } },
        { id: 10, name: 'Marcos Llorente', position: 'Centrocampista', number: 14, teamId: 3, stats: { goals: 6, assists: 12, yellowCards: 3, redCards: 0, fouls: 19 } },
        { id: 11, name: 'Jan Oblak', position: 'Portero', number: 13, teamId: 3, stats: { goals: 0, assists: 0, yellowCards: 1, redCards: 0, fouls: 3 } },
        { id: 12, name: 'José María Giménez', position: 'Defensa', number: 2, teamId: 3, stats: { goals: 1, assists: 1, yellowCards: 8, redCards: 0, fouls: 35 } },
        
        // Sevilla
        { id: 13, name: 'Youssef En-Nesyri', position: 'Delantero', number: 15, teamId: 4, stats: { goals: 14, assists: 4, yellowCards: 3, redCards: 0, fouls: 16 } },
        { id: 14, name: 'Ivan Rakitić', position: 'Centrocampista', number: 10, teamId: 4, stats: { goals: 5, assists: 8, yellowCards: 4, redCards: 0, fouls: 21 } },
        { id: 15, name: 'Marko Dmitrović', position: 'Portero', number: 1, teamId: 4, stats: { goals: 0, assists: 0, yellowCards: 2, redCards: 0, fouls: 4 } },
        { id: 16, name: 'Jesús Navas', position: 'Defensa', number: 16, teamId: 4, stats: { goals: 0, assists: 6, yellowCards: 5, redCards: 0, fouls: 18 } },
        
        // Valencia
        { id: 17, name: 'Hugo Duro', position: 'Delantero', number: 9, teamId: 5, stats: { goals: 12, assists: 3, yellowCards: 4, redCards: 0, fouls: 14 } },
        { id: 18, name: 'André Almeida', position: 'Centrocampista', number: 8, teamId: 5, stats: { goals: 4, assists: 7, yellowCards: 6, redCards: 0, fouls: 23 } },
        { id: 19, name: 'Giorgi Mamardashvili', position: 'Portero', number: 25, teamId: 5, stats: { goals: 0, assists: 0, yellowCards: 1, redCards: 0, fouls: 2 } },
        { id: 20, name: 'Gabriel Paulista', position: 'Defensa', number: 5, teamId: 5, stats: { goals: 2, assists: 0, yellowCards: 9, redCards: 1, fouls: 38 } },
        
        // Villarreal
        { id: 21, name: 'Gerard Moreno', position: 'Delantero', number: 7, teamId: 6, stats: { goals: 11, assists: 5, yellowCards: 2, redCards: 0, fouls: 12 } },
        { id: 22, name: 'Dani Parejo', position: 'Centrocampista', number: 5, teamId: 6, stats: { goals: 3, assists: 9, yellowCards: 7, redCards: 0, fouls: 26 } },
        { id: 23, name: 'Filip Jörgensen', position: 'Portero', number: 1, teamId: 6, stats: { goals: 0, assists: 0, yellowCards: 0, redCards: 0, fouls: 1 } },
        { id: 24, name: 'Pau Torres', position: 'Defensa', number: 4, teamId: 6, stats: { goals: 1, assists: 2, yellowCards: 4, redCards: 0, fouls: 22 } }
    ],
    matches: [
        {
            id: 1,
            homeTeamId: 1,
            awayTeamId: 2,
            date: '2024-02-15T20:00:00',
            stadium: 'Santiago Bernabéu',
            status: 'upcoming',
            score: null
        },
        {
            id: 2,
            homeTeamId: 3,
            awayTeamId: 4,
            date: '2024-02-10T18:30:00',
            stadium: 'Metropolitano',
            status: 'recent',
            score: { home: 2, away: 1 }
        },
        {
            id: 3,
            homeTeamId: 5,
            awayTeamId: 6,
            date: '2024-02-20T21:00:00',
            stadium: 'Mestalla',
            status: 'upcoming',
            score: null
        },
        {
            id: 4,
            homeTeamId: 2,
            awayTeamId: 1,
            date: '2024-02-05T20:00:00',
            stadium: 'Camp Nou',
            status: 'recent',
            score: { home: 1, away: 3 }
        },
        {
            id: 5,
            homeTeamId: 4,
            awayTeamId: 3,
            date: '2024-02-25T19:00:00',
            stadium: 'Ramón Sánchez Pizjuán',
            status: 'upcoming',
            score: null
        },
        {
            id: 6,
            homeTeamId: 6,
            awayTeamId: 5,
            date: '2024-02-01T20:30:00',
            stadium: 'La Cerámica',
            status: 'recent',
            score: { home: 0, away: 2 }
        }
    ]
};

// Estado de la aplicación
let currentUser = null;
let currentSection = 'home';

// Elementos del DOM
const loginBtn = document.getElementById('loginBtn');
const loginModal = document.getElementById('loginModal');
const loginForm = document.getElementById('loginForm');
const matchDetailModal = document.getElementById('matchDetailModal');
const playerDetailModal = document.getElementById('playerDetailModal');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.section');

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    setupNavigation();
    setupCarousel();
    setupModals();
    setupFilters();
    loadData();
    setupEventListeners();
}

// Navegación
function setupNavigation() {
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetSection = link.getAttribute('href').substring(1);
            showSection(targetSection);
        });
    });
}

function showSection(sectionId) {
    // Ocultar todas las secciones
    sections.forEach(section => section.classList.remove('active'));
    
    // Mostrar la sección seleccionada
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
    }
    
    // Actualizar navegación activa
    navLinks.forEach(link => link.classList.remove('active'));
    const activeLink = document.querySelector(`[href="#${sectionId}"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }
    
    currentSection = sectionId;
}

// Carrusel
function setupCarousel() {
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    
    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        slides[index].classList.add('active');
        dots[index].classList.add('active');
    }
    
    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }
    
    // Cambio automático cada 5 segundos
    setInterval(nextSlide, 5000);
    
    // Control manual con dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlide = index;
            showSlide(currentSlide);
        });
    });
}

// Modales
function setupModals() {
    // Login modal
    loginBtn.addEventListener('click', () => {
        loginModal.style.display = 'block';
    });
    
    // Cerrar modales
    document.querySelectorAll('.close').forEach(closeBtn => {
        closeBtn.addEventListener('click', () => {
            loginModal.style.display = 'none';
            matchDetailModal.style.display = 'none';
            playerDetailModal.style.display = 'none';
        });
    });
    
    // Cerrar modal al hacer clic fuera
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            e.target.style.display = 'none';
        }
    });
    
    // Login form
    loginForm.addEventListener('submit', handleLogin);
}

function handleLogin(e) {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    const user = mockData.users.find(u => u.username === username && u.password === password);
    
    if (user) {
        currentUser = user;
        loginBtn.innerHTML = `<i class="fas fa-user"></i> ${user.name}`;
        loginModal.style.display = 'none';
        showMessage('¡Bienvenido, ' + user.name + '!', 'success');
    } else {
        showMessage('Usuario o contraseña incorrectos', 'error');
    }
}

// Filtros
function setupFilters() {
    // Filtros de partidos
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterMatches(btn.dataset.filter);
        });
    });
    
    // Filtros de jugadores
    document.getElementById('teamFilter').addEventListener('change', filterPlayers);
    document.getElementById('positionFilter').addEventListener('change', filterPlayers);
}

// Carga de datos
function loadData() {
    loadFeaturedMatches();
    loadAllMatches();
    loadTeams();
    loadPlayers();
    populateTeamFilter();
}

function loadFeaturedMatches() {
    const container = document.getElementById('featuredMatches');
    const featuredMatches = mockData.matches.slice(0, 3);
    
    container.innerHTML = featuredMatches.map(match => createMatchCard(match)).join('');
}

function loadAllMatches() {
    const container = document.getElementById('allMatches');
    container.innerHTML = mockData.matches.map(match => createMatchCard(match)).join('');
    
    // Agregar event listeners a las tarjetas
    container.querySelectorAll('.match-card').forEach(card => {
        card.addEventListener('click', () => {
            const matchId = parseInt(card.dataset.matchId);
            showMatchDetail(matchId);
        });
    });
}

function loadTeams() {
    const container = document.getElementById('teamsGrid');
    container.innerHTML = mockData.teams.map(team => createTeamCard(team)).join('');
    
    // Agregar event listeners a las tarjetas de equipo
    container.querySelectorAll('.team-card').forEach(card => {
        card.addEventListener('click', () => {
            const teamId = parseInt(card.dataset.teamId);
            showTeamPlayers(teamId);
        });
    });
}

function loadPlayers() {
    const container = document.getElementById('playersGrid');
    container.innerHTML = mockData.players.map(player => createPlayerCard(player)).join('');
    
    // Agregar event listeners a las tarjetas
    container.querySelectorAll('.player-card').forEach(card => {
        card.addEventListener('click', () => {
            const playerId = parseInt(card.dataset.playerId);
            showPlayerDetail(playerId);
        });
    });
}

function populateTeamFilter() {
    const teamFilter = document.getElementById('teamFilter');
    teamFilter.innerHTML = '<option value="">Todos los equipos</option>' +
        mockData.teams.map(team => `<option value="${team.id}">${team.name}</option>`).join('');
}

// Creación de tarjetas
function createMatchCard(match) {
    const homeTeam = mockData.teams.find(t => t.id === match.homeTeamId);
    const awayTeam = mockData.teams.find(t => t.id === match.awayTeamId);
    const matchDate = new Date(match.date);
    const isUpcoming = match.status === 'upcoming';
    
    return `
        <div class="match-card" data-match-id="${match.id}">
            <div class="match-header">
                <div class="match-date">
                    <i class="fas fa-calendar"></i>
                    ${matchDate.toLocaleDateString('es-ES', { 
                        day: '2-digit', 
                        month: '2-digit', 
                        year: 'numeric' 
                    })}
                    <br>
                    <i class="fas fa-clock"></i>
                    ${matchDate.toLocaleTimeString('es-ES', { 
                        hour: '2-digit', 
                        minute: '2-digit' 
                    })}
                </div>
                <div class="match-status ${match.status}">
                    ${isUpcoming ? 'Próximo' : 'Finalizado'}
                </div>
            </div>
            <div class="match-teams">
                <div class="team">
                    <div class="team-logo" style="background: ${homeTeam.color}">
                        ${homeTeam.logo}
                    </div>
                    <div class="team-name">${homeTeam.name}</div>
                </div>
                <div class="match-vs">VS</div>
                <div class="team">
                    <div class="team-logo" style="background: ${awayTeam.color}">
                        ${awayTeam.logo}
                    </div>
                    <div class="team-name">${awayTeam.name}</div>
                </div>
            </div>
            <div class="match-stadium">
                <i class="fas fa-map-marker-alt"></i>
                ${match.stadium}
            </div>
        </div>
    `;
}

function createTeamCard(team) {
    return `
        <div class="team-card" data-team-id="${team.id}">
            <div class="team-card-logo" style="background: ${team.color}">
                ${team.logo}
            </div>
            <div class="team-card-name">${team.name}</div>
            <div class="team-card-stats">
                <div class="team-stat">
                    <div class="team-stat-value">${team.stats.wins}</div>
                    <div class="team-stat-label">Victorias</div>
                </div>
                <div class="team-stat">
                    <div class="team-stat-value">${team.stats.draws}</div>
                    <div class="team-stat-label">Empates</div>
                </div>
                <div class="team-stat">
                    <div class="team-stat-value">${team.stats.losses}</div>
                    <div class="team-stat-label">Derrotas</div>
                </div>
            </div>
        </div>
    `;
}

function createPlayerCard(player) {
    const team = mockData.teams.find(t => t.id === player.teamId);
    
    return `
        <div class="player-card" data-player-id="${player.id}" data-team-id="${player.teamId}" data-position="${player.position}">
            <div class="player-avatar">
                ${player.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div class="player-name">${player.name}</div>
            <div class="player-position">${player.position} #${player.number}</div>
            <div class="player-stats">
                <div class="player-stat">
                    <div class="player-stat-value">${player.stats.goals}</div>
                    <div class="player-stat-label">Goles</div>
                </div>
                <div class="player-stat">
                    <div class="player-stat-value">${player.stats.assists}</div>
                    <div class="player-stat-label">Asistencias</div>
                </div>
                <div class="player-stat">
                    <div class="player-stat-value">${player.stats.yellowCards}</div>
                    <div class="player-stat-label">Amarillas</div>
                </div>
                <div class="player-stat">
                    <div class="player-stat-value">${player.stats.redCards}</div>
                    <div class="player-stat-label">Rojas</div>
                </div>
            </div>
        </div>
    `;
}

// Filtros
function filterMatches(filter) {
    const container = document.getElementById('allMatches');
    const matchCards = container.querySelectorAll('.match-card');
    
    matchCards.forEach(card => {
        const matchId = parseInt(card.dataset.matchId);
        const match = mockData.matches.find(m => m.id === matchId);
        
        if (filter === 'all' || match.status === filter) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

function filterPlayers() {
    const teamFilter = document.getElementById('teamFilter').value;
    const positionFilter = document.getElementById('positionFilter').value;
    const playerCards = document.querySelectorAll('.player-card');
    
    playerCards.forEach(card => {
        const teamId = card.dataset.teamId;
        const position = card.dataset.position;
        
        const teamMatch = !teamFilter || teamId === teamFilter;
        const positionMatch = !positionFilter || position === positionFilter;
        
        if (teamMatch && positionMatch) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Detalles
function showMatchDetail(matchId) {
    const match = mockData.matches.find(m => m.id === matchId);
    const homeTeam = mockData.teams.find(t => t.id === match.homeTeamId);
    const awayTeam = mockData.teams.find(t => t.id === match.awayTeamId);
    const homePlayers = mockData.players.filter(p => p.teamId === match.homeTeamId);
    const awayPlayers = mockData.players.filter(p => p.teamId === match.awayTeamId);
    
    const matchDate = new Date(match.date);
    
    const content = document.getElementById('matchDetailContent');
    content.innerHTML = `
        <h2>${homeTeam.name} vs ${awayTeam.name}</h2>
        <div class="match-detail-info">
            <p><strong>Fecha:</strong> ${matchDate.toLocaleDateString('es-ES', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
            })}</p>
            <p><strong>Hora:</strong> ${matchDate.toLocaleTimeString('es-ES', { 
                hour: '2-digit', 
                minute: '2-digit' 
            })}</p>
            <p><strong>Estadio:</strong> ${match.stadium}</p>
            <p><strong>Estado:</strong> ${match.status === 'upcoming' ? 'Próximo' : 'Finalizado'}</p>
            ${match.score ? `<p><strong>Resultado:</strong> ${match.score.home} - ${match.score.away}</p>` : ''}
        </div>
        
        <div class="teams-detail">
            <div class="team-detail">
                <h3>${homeTeam.name}</h3>
                <div class="team-players">
                    ${homePlayers.map(player => `
                        <div class="player-detail-item">
                            <span class="player-number">#${player.number}</span>
                            <span class="player-name">${player.name}</span>
                            <span class="player-position">${player.position}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div class="team-detail">
                <h3>${awayTeam.name}</h3>
                <div class="team-players">
                    ${awayPlayers.map(player => `
                        <div class="player-detail-item">
                            <span class="player-number">#${player.number}</span>
                            <span class="player-name">${player.name}</span>
                            <span class="player-position">${player.position}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
    
    matchDetailModal.style.display = 'block';
}

function showTeamPlayers(teamId) {
    const team = mockData.teams.find(t => t.id === teamId);
    const teamPlayers = mockData.players.filter(p => p.teamId === teamId);
    
    const content = document.getElementById('playerDetailContent');
    content.innerHTML = `
        <div class="team-players-header">
            <div class="team-players-logo" style="background: ${team.color}">
                ${team.logo}
            </div>
            <div class="team-players-info">
                <h2>${team.name}</h2>
                <p><strong>Total de jugadores:</strong> ${teamPlayers.length}</p>
                <p><strong>Estadísticas del equipo:</strong> ${team.stats.wins}V - ${team.stats.draws}E - ${team.stats.losses}D</p>
            </div>
        </div>
        
        <div class="team-players-list">
            <h3>Plantilla Completa</h3>
            <div class="players-by-position">
                ${groupPlayersByPosition(teamPlayers)}
            </div>
        </div>
    `;
    
    playerDetailModal.style.display = 'block';
    
    // Agregar event listeners a los jugadores individuales
    setTimeout(() => {
        const playerItems = document.querySelectorAll('.team-player-item');
        playerItems.forEach(item => {
            item.addEventListener('click', () => {
                const playerId = parseInt(item.dataset.playerId);
                showPlayerDetail(playerId);
            });
        });
    }, 100);
}

function groupPlayersByPosition(players) {
    const positions = ['Portero', 'Defensa', 'Centrocampista', 'Delantero'];
    let html = '';
    
    positions.forEach(position => {
        const positionPlayers = players.filter(p => p.position === position);
        if (positionPlayers.length > 0) {
            html += `
                <div class="position-group">
                    <h4>${position}s (${positionPlayers.length})</h4>
                    <div class="position-players">
                        ${positionPlayers.map(player => `
                            <div class="team-player-item" data-player-id="${player.id}">
                                <div class="team-player-number">#${player.number}</div>
                                <div class="team-player-info">
                                    <div class="team-player-name">${player.name}</div>
                                    <div class="team-player-stats">
                                        <span class="stat">⚽ ${player.stats.goals}</span>
                                        <span class="stat">🎯 ${player.stats.assists}</span>
                                        <span class="stat">🟨 ${player.stats.yellowCards}</span>
                                        <span class="stat">🟥 ${player.stats.redCards}</span>
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }
    });
    
    return html;
}

function showPlayerDetail(playerId) {
    const player = mockData.players.find(p => p.id === playerId);
    const team = mockData.teams.find(t => t.id === player.teamId);
    
    const content = document.getElementById('playerDetailContent');
    content.innerHTML = `
        <div class="player-detail-header">
            <div class="player-detail-avatar">
                ${player.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div class="player-detail-info">
                <h2>${player.name}</h2>
                <p><strong>Equipo:</strong> ${team.name}</p>
                <p><strong>Posición:</strong> ${player.position}</p>
                <p><strong>Número:</strong> #${player.number}</p>
            </div>
        </div>
        
        <div class="player-stats-detail">
            <h3>Estadísticas de la Temporada</h3>
            <div class="stats-grid">
                <div class="stat-item">
                    <div class="stat-value">${player.stats.goals}</div>
                    <div class="stat-label">Goles</div>
                </div>
                <div class="stat-item">
                    <div class="stat-value">${player.stats.assists}</div>
                    <div class="stat-label">Asistencias</div>
                </div>
                <div class="stat-item">
                    <div class="stat-value">${player.stats.yellowCards}</div>
                    <div class="stat-label">Tarjetas Amarillas</div>
                </div>
                <div class="stat-item">
                    <div class="stat-value">${player.stats.redCards}</div>
                    <div class="stat-label">Tarjetas Rojas</div>
                </div>
                <div class="stat-item">
                    <div class="stat-value">${player.stats.fouls}</div>
                    <div class="stat-label">Faltas Cometidas</div>
                </div>
            </div>
        </div>
    `;
    
    playerDetailModal.style.display = 'block';
}

// Utilidades
function showMessage(message, type) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = message;
    
    document.body.appendChild(messageDiv);
    
    setTimeout(() => {
        messageDiv.remove();
    }, 3000);
}

function setupEventListeners() {
    // Event listeners adicionales si son necesarios
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            loginModal.style.display = 'none';
            matchDetailModal.style.display = 'none';
            playerDetailModal.style.display = 'none';
        }
    });
}

// Estilos adicionales para los detalles
const additionalStyles = `
    .match-detail-info {
        background: #f8f9fa;
        padding: 1rem;
        border-radius: 10px;
        margin-bottom: 2rem;
    }
    
    .match-detail-info p {
        margin: 0.5rem 0;
    }
    
    .teams-detail {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 2rem;
    }
    
    .team-detail h3 {
        color: #2c3e50;
        margin-bottom: 1rem;
        text-align: center;
    }
    
    .team-players {
        background: #f8f9fa;
        border-radius: 10px;
        padding: 1rem;
    }
    
    .player-detail-item {
        display: flex;
        align-items: center;
        gap: 1rem;
        padding: 0.5rem;
        border-bottom: 1px solid #dee2e6;
    }
    
    .player-detail-item:last-child {
        border-bottom: none;
    }
    
    .player-number {
        background: #667eea;
        color: white;
        padding: 0.25rem 0.5rem;
        border-radius: 5px;
        font-weight: 600;
        min-width: 30px;
        text-align: center;
    }
    
    .player-detail-header {
        display: flex;
        align-items: center;
        gap: 2rem;
        margin-bottom: 2rem;
    }
    
    .player-detail-avatar {
        width: 100px;
        height: 100px;
        border-radius: 50%;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-weight: 700;
        font-size: 2.5rem;
    }
    
    .player-detail-info h2 {
        color: #2c3e50;
        margin-bottom: 1rem;
    }
    
    .player-detail-info p {
        margin: 0.5rem 0;
        color: #7f8c8d;
    }
    
    .player-stats-detail h3 {
        color: #2c3e50;
        margin-bottom: 1rem;
        text-align: center;
    }
    
    .stats-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
        gap: 1rem;
    }
    
    .stat-item {
        background: #f8f9fa;
        padding: 1rem;
        border-radius: 10px;
        text-align: center;
    }
    
    .stat-value {
        font-size: 2rem;
        font-weight: 700;
        color: #667eea;
    }
    
    .stat-label {
        font-size: 0.9rem;
        color: #7f8c8d;
        margin-top: 0.5rem;
    }
    
    /* Estilos para la vista de jugadores del equipo */
    .team-players-header {
        display: flex;
        align-items: center;
        gap: 2rem;
        margin-bottom: 2rem;
        padding-bottom: 1rem;
        border-bottom: 2px solid #ecf0f1;
    }
    
    .team-players-logo {
        width: 80px;
        height: 80px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-weight: 700;
        font-size: 2rem;
    }
    
    .team-players-info h2 {
        color: #2c3e50;
        margin-bottom: 0.5rem;
    }
    
    .team-players-info p {
        margin: 0.25rem 0;
        color: #7f8c8d;
    }
    
    .team-players-list h3 {
        color: #2c3e50;
        margin-bottom: 1.5rem;
        text-align: center;
    }
    
    .players-by-position {
        display: flex;
        flex-direction: column;
        gap: 1.5rem;
    }
    
    .position-group h4 {
        color: #667eea;
        margin-bottom: 1rem;
        padding: 0.5rem;
        background: #f8f9fa;
        border-radius: 8px;
        border-left: 4px solid #667eea;
    }
    
    .position-players {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 1rem;
    }
    
    .team-player-item {
        display: flex;
        align-items: center;
        gap: 1rem;
        padding: 1rem;
        background: white;
        border-radius: 10px;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        cursor: pointer;
        transition: all 0.3s ease;
        border-left: 4px solid #667eea;
    }
    
    .team-player-item:hover {
        transform: translateY(-2px);
        box-shadow: 0 5px 20px rgba(0, 0, 0, 0.15);
    }
    
    .team-player-number {
        background: #667eea;
        color: white;
        padding: 0.5rem;
        border-radius: 50%;
        font-weight: 700;
        min-width: 40px;
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 0.9rem;
    }
    
    .team-player-info {
        flex: 1;
    }
    
    .team-player-name {
        font-weight: 600;
        color: #2c3e50;
        margin-bottom: 0.5rem;
        font-size: 1.1rem;
    }
    
    .team-player-stats {
        display: flex;
        gap: 1rem;
        flex-wrap: wrap;
    }
    
    .team-player-stats .stat {
        background: #ecf0f1;
        padding: 0.25rem 0.5rem;
        border-radius: 15px;
        font-size: 0.8rem;
        color: #2c3e50;
        font-weight: 500;
    }
    
    @media (max-width: 768px) {
        .teams-detail {
            grid-template-columns: 1fr;
        }
        
        .player-detail-header,
        .team-players-header {
            flex-direction: column;
            text-align: center;
        }
        
        .stats-grid {
            grid-template-columns: repeat(2, 1fr);
        }
        
        .position-players {
            grid-template-columns: 1fr;
        }
        
        .team-player-stats {
            gap: 0.5rem;
        }
    }
`;

// Agregar estilos adicionales al documento
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);
