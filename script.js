// Screen Management
function showScreen(screenId) {
    // Hide all screens
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => screen.classList.remove('active'));
    
    // Show target screen
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
        targetScreen.classList.add('active');
    }
    
    // Update navigation active state
    updateNavigation(screenId);
}

function updateNavigation(screenId) {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => item.classList.remove('active'));
    
    // Map screen IDs to navigation items
    const navMapping = {
        'dashboard-screen': 0,
        'payments-screen': 1,
        'chat-screen': 2,
        'profile-screen': 3
    };
    
    const activeIndex = navMapping[screenId];
    if (activeIndex !== undefined) {
        const activeNavItems = document.querySelectorAll('.nav-item');
        if (activeNavItems[activeIndex]) {
            activeNavItems[activeIndex].classList.add('active');
        }
    }
}

// Login functionality
function showDashboard() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    if (username && password) {
        // Simple validation - in real app, this would be server-side
        showScreen('dashboard-screen');
        
        // Update greeting with username
        const greeting = document.querySelector('.user-greeting h3');
        if (greeting && username) {
            greeting.textContent = `¡Hola, ${username}!`;
        }
    } else {
        alert('Por favor ingresa usuario y contraseña');
    }
}

// Chat functionality
let chatMessages = [
    {
        type: 'bot',
        message: '¡Hola María! Soy tu asistente virtual de la Cooperativa San Joaquín R.L. ¿En qué puedo ayudarte hoy?',
        time: '10:30 AM'
    }
];

// Base de conocimiento de créditos
const creditKnowledge = {
    tipos: {
        'dpf': {
            nombre: 'Crédito Garantía DPF',
            descripcion: 'Crédito respaldado por Depósito a Plazo Fijo',
            tasa_bs: '12.25% nominal (TEA: 11.81%)',
            tasa_usd: '11.75% nominal (TEA: 12.34%)',
            plazo: 'Hasta 60 meses (Bs) / 78 meses (USD)',
            monto: 'Mín: Bs 400 o USD 100. Hasta 80-85% del DPF',
            garantia: 'Depósito a Plazo Fijo'
        },
        'personal': {
            nombre: 'Consumo y Microcrédito Personal',
            descripcion: 'Para gastos personales o microempresas',
            tasa_bs: '12-18% nominal aproximado',
            plazo: 'Hasta 48-60 meses',
            garantia: 'Garantía personal (aval o firma)',
            proposito: 'Gastos cotidianos, vehículos, microempresas'
        },
        'institucional': {
            nombre: 'Crédito Garantía Institucional',
            descripcion: 'Avalado por tu institución empleadora',
            tasa_dependiente: '16.75% nominal (TEA: 17.45%)',
            tasa_independiente: '18.25% nominal (TEA: 18.03%)',
            monto: 'USD 200 - USD 3,500',
            plazo: 'Máximo 48 meses',
            ahorro_requerido: '6.5% del monto solicitado'
        },
        'vivienda_social': {
            nombre: 'Vivienda de Interés Social',
            descripcion: 'Para compra, construcción o mejora de vivienda única',
            tasa_1: '5.50% (hasta UFV 255,000)',
            tasa_2: '6.00% (UFV 255,001-380,000)',
            tasa_3: '6.50% (UFV 380,001-460,000)',
            plazo: '12-60 meses',
            ahorro_requerido: '2.5% del monto'
        },
        'vivienda_construccion': {
            nombre: 'Vivienda y Construcción',
            descripcion: 'Para proyectos de construcción más amplios',
            tasa_bs: '13.50% nominal (TEA: 12.90%)',
            tasa_usd: '12.50% nominal (TEA: 14.02%)',
            plazo: '12-120 meses (10 años)',
            monto_min: 'Bs 20,000'
        }
    },
    
    // Simulación de estados de créditos
    creditStatus: {
        'maria_gonzalez': {
            solicitud_pendiente: {
                tipo: 'Vivienda de Interés Social',
                monto: 'Bs 180,000',
                estado: 'En evaluación',
                fecha_solicitud: '15 de Enero 2026',
                tiempo_respuesta: '3-5 días hábiles'
            },
            historial: [
                {
                    tipo: 'Consumo Personal',
                    monto: 'Bs 25,000',
                    estado: 'Pagado',
                    fecha: 'Marzo 2024'
                }
            ]
        }
    }
};

// Respuestas inteligentes del bot
function getIntelligentResponse(userMessage) {
    const message = userMessage.toLowerCase();
    
    // Consultas sobre tipos de crédito
    if (message.includes('tipos de crédito') || message.includes('qué créditos') || message.includes('créditos disponibles')) {
        return `📋 **Tipos de Crédito Disponibles:**

🏦 **1. Crédito Garantía DPF**
• Tasa: 12.25% (Bs) / 11.75% (USD)
• Garantía: Tu Depósito a Plazo Fijo

👤 **2. Consumo y Microcrédito Personal**
• Para gastos personales o microempresas
• Garantía personal (aval)

🏢 **3. Crédito Garantía Institucional**
• Avalado por tu empleador
• Hasta USD 3,500

🏠 **4. Vivienda de Interés Social**
• Tasas desde 5.50%
• Para tu vivienda única

🏗️ **5. Vivienda y Construcción**
• Hasta 10 años de plazo
• Para proyectos grandes

¿Te interesa alguno en particular?`;
    }
    
    // Estado de solicitud
    if (message.includes('mi crédito') || message.includes('solicitud') || message.includes('aprobado') || message.includes('estado')) {
        const status = creditKnowledge.creditStatus.maria_gonzalez.solicitud_pendiente;
        return `📄 **Estado de tu Solicitud:**

**Tipo:** ${status.tipo}
**Monto:** ${status.monto}
**Estado:** ✏️ ${status.estado}
**Fecha solicitud:** ${status.fecha_solicitud}
**Tiempo estimado:** ${status.tiempo_respuesta}

Tu solicitud está siendo evaluada por nuestro equipo. Te notificaremos pronto. ¿Necesitas más información?`;
    }
    
    // Crédito DPF específico
    if (message.includes('dpf') || message.includes('plazo fijo')) {
        const dpf = creditKnowledge.tipos.dpf;
        return `💰 **Crédito Garantía DPF:**

**Ventajas:**
• Tasa preferencial: ${dpf.tasa_bs}
• Aprobación rápida
• Hasta ${dpf.plazo}

**Requisitos:**
• Tener un DPF como garantía
• Ahorro mínimo: Bs 50 o USD 10
• Monto: ${dpf.monto}

¿Tienes un DPF y te interesa este crédito?`;
    }
    
    // Crédito vivienda
    if (message.includes('vivienda') || message.includes('casa') || message.includes('construcción')) {
        return `🏠 **Créditos para Vivienda:**

**Vivienda de Interés Social:**
• Tasas desde 5.50% 
• Para compra, construcción, mejoras
• Ahorro requerido: 2.5%

**Vivienda y Construcción:**
• Hasta 10 años de plazo
• Para proyectos más grandes
• Desde Bs 20,000

¿Es para compra, construcción o mejoras?`;
    }
    
    // Tasas de interés
    if (message.includes('tasa') || message.includes('interés') || message.includes('porcentaje')) {
        return `📊 **Nuestras Tasas Competitivas:**

🏦 **DPF:** 11.81% TEA (Bs)
👤 **Personal:** 12-18% aprox
🏢 **Institucional:** 16.75-18.25%
🏠 **Vivienda Social:** 5.50-6.50%
🏗️ **Construcción:** 12.90% TEA

*Las tasas pueden variar según evaluación crediticia.

¿Te interesa simular un crédito?`;
    }
    
    // Requisitos generales
    if (message.includes('requisitos') || message.includes('documentos') || message.includes('necesito')) {
        return `📋 **Requisitos Generales:**

**Documentos básicos:**
• Cédula de identidad vigente
• Comprobante de ingresos
• Referencias personales y comerciales

**Según tipo de crédito:**
• DPF: Tu depósito como garantía
• Personal: Aval o garante
• Institucional: Carta del empleador
• Vivienda: Documentos del inmueble

¿Para qué tipo de crédito necesitas información?`;
    }
    
    // Saldo y consultas de cuenta
    if (message.includes('saldo') || message.includes('cuenta') || message.includes('dinero')) {
        return `💳 **Tu información de cuenta:**

**Saldo disponible:** Bs 2,450,000
**Cuenta de ahorros:** Activa
**Historial crediticio:** Excelente ✅

¿Necesitas alguna consulta específica sobre tu cuenta?`;
    }
    
    // Respuestas por defecto más contextuales
    const defaultResponses = [
        '¿Te gustaría conocer nuestros tipos de crédito disponibles?',
        'Puedo ayudarte con información sobre créditos, tu cuenta o servicios de la cooperativa.',
        'Como cooperativa desde 1964, ofrecemos créditos DPF, vivienda, consumo e institucionales. ¿Cuál te interesa?',
        '¿Necesitas consultar el estado de alguna solicitud de crédito?',
        'Estoy aquí para ayudarte con cualquier consulta sobre la Cooperativa San Joaquín R.L.',
        '¿Te interesa simular un crédito o conocer nuestras tasas preferenciales?'
    ];
    
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
}

function sendMessage() {
    const messageInput = document.getElementById('messageInput');
    const message = messageInput.value.trim();
    
    if (message) {
        // Add user message
        addMessage('user', message, getCurrentTime());
        messageInput.value = '';
        
        // Show typing indicator
        showTypingIndicator();
        
        // Get intelligent response after a delay
        setTimeout(() => {
            hideTypingIndicator();
            const intelligentResponse = getIntelligentResponse(message);
            addMessage('bot', intelligentResponse, getCurrentTime());
        }, 1500);
    }
}

function showTypingIndicator() {
    const chatMessages = document.getElementById('chatMessages');
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message bot-message typing-indicator';
    typingDiv.id = 'typing-indicator';
    
    typingDiv.innerHTML = `
        <div class="message-avatar">
            <i class="fas fa-robot"></i>
        </div>
        <div class="message-content">
            <div class="typing-dots">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </div>
    `;
    
    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function hideTypingIndicator() {
    const typingIndicator = document.getElementById('typing-indicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

function addMessage(type, message, time) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}-message`;
    
    const avatarIcon = type === 'bot' ? 'fas fa-robot' : 'fas fa-user';
    
    messageDiv.innerHTML = `
        <div class="message-avatar">
            <i class="${avatarIcon}"></i>
        </div>
        <div class="message-content">
            <p>${message}</p>
            <span class="message-time">${time}</span>
        </div>
    `;
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getCurrentTime() {
    const now = new Date();
    return now.toLocaleTimeString('es-ES', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: true 
    });
}

// Allow Enter key to send messages
document.addEventListener('DOMContentLoaded', function() {
    const messageInput = document.getElementById('messageInput');
    if (messageInput) {
        messageInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
});

// Quick Actions
function showTransfer() {
    alert('Función de transferencia - En desarrollo\n\nEsta funcionalidad estará disponible en la próxima versión.');
}

function showPayments() {
    showScreen('payments-screen');
}

function showQRPayment() {
    alert('Pago por QR - En desarrollo\n\nEscaneá el código QR del comercio para realizar el pago de forma rápida y segura.');
}

function showStatements() {
    alert('Extractos Bancarios\n\n📄 Extractos disponibles:\n• Último mes\n• Últimos 3 meses\n• Últimos 6 meses\n• Año actual\n\n💾 Formatos: PDF, Excel\n📧 Envío por email disponible');
}

function showCredit() {
    alert('Solicitud de crédito - En desarrollo\n\nPuedes solicitar un crédito visitando una de nuestras oficinas o contactando a tu asesor.');
}

function showSavings() {
    alert('Productos de ahorro - En desarrollo\n\nConsulta nuestros planes de ahorro:\n• Ahorro programado\n• CDT\n• Cuenta de ahorros premium');
}

// Balance toggle functionality
document.addEventListener('DOMContentLoaded', function() {
    const toggleBalance = document.querySelector('.toggle-balance');
    const balanceAmount = document.querySelector('.balance-amount h2');
    let balanceVisible = true;
    
    if (toggleBalance && balanceAmount) {
        toggleBalance.addEventListener('click', function() {
            if (balanceVisible) {
                balanceAmount.textContent = '••••••••';
                toggleBalance.className = 'fas fa-eye-slash toggle-balance';
            } else {
                balanceAmount.textContent = 'Bs 2,450,000';
                toggleBalance.className = 'fas fa-eye toggle-balance';
            }
            balanceVisible = !balanceVisible;
        });
    }
});

// Notification functionality
document.addEventListener('DOMContentLoaded', function() {
    const notificationIcon = document.querySelector('.notification-icon');
    
    if (notificationIcon) {
        notificationIcon.addEventListener('click', function() {
            alert('Notificaciones:\n\n• Tu depósito de nómina ha sido procesado\n• Recordatorio: Pago de servicios públicos vence mañana\n• Nueva funcionalidad disponible: Chat IA');
        });
    }
});

// Payment categories functionality
document.addEventListener('DOMContentLoaded', function() {
    const categoryItems = document.querySelectorAll('.category-item');
    
    categoryItems.forEach(item => {
        item.addEventListener('click', function() {
            const categoryText = this.querySelector('span').textContent;
            alert(`Pago de ${categoryText} - En desarrollo\n\nEsta funcionalidad estará disponible próximamente.`);
        });
    });
});

// Profile menu functionality
document.addEventListener('DOMContentLoaded', function() {
    const menuItems = document.querySelectorAll('.menu-item:not(.logout)');
    
    menuItems.forEach(item => {
        item.addEventListener('click', function() {
            const menuText = this.querySelector('span').textContent;
            alert(`${menuText} - En desarrollo\n\nEsta funcionalidad estará disponible en futuras versiones.`);
        });
    });
});

// Add smooth transitions
document.addEventListener('DOMContentLoaded', function() {
    // Add loading animation to buttons
    const buttons = document.querySelectorAll('button, .action-item, .category-item');
    
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
});

// Simulate real-time updates
function simulateRealTimeUpdates() {
    // Simulate balance updates (very subtle)
    setInterval(() => {
        const balanceAmount = document.querySelector('.balance-amount h2');
        if (balanceAmount && balanceAmount.textContent !== '••••••••') {
            // Small random fluctuation to simulate real banking
            const currentBalance = 2450000;
            const fluctuation = Math.floor(Math.random() * 1000) - 500;
            const newBalance = currentBalance + fluctuation;
            balanceAmount.textContent = `Bs ${newBalance.toLocaleString()}`;
        }
    }, 30000); // Update every 30 seconds
}

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    // Start with login screen
    showScreen('login-screen');
    
    // Initialize real-time updates
    simulateRealTimeUpdates();
    
    // Add some interactive feedback
    console.log('🏦 Cooperativa Digital App initialized');
    console.log('🎨 Using institutional colors: Primary Blue #11104B, Green #00823D, Gold #E7B821');
});

// Service Worker registration (for future PWA functionality)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // This would be implemented in a real app for offline functionality
        console.log('💡 Service Worker support detected - Ready for PWA implementation');
    });
}

// Export functions for potential module use
window.CoopDigitalApp = {
    showScreen,
    showDashboard,
    sendMessage,
    showTransfer,
    showPayments,
    showQRPayment,
    showStatements,
    showCredit,
    showSavings
};