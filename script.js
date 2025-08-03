// Birthday Magic JavaScript
document.addEventListener('DOMContentLoaded', function() {
    
    // Surprise button functionality
    const surpriseBtn = document.getElementById('surprise-btn');
    const surpriseContent = document.getElementById('surprise-content');
    
    surpriseBtn.addEventListener('click', function() {
        if (surpriseContent.classList.contains('surprise-hidden')) {
            surpriseContent.classList.remove('surprise-hidden');
            surpriseContent.classList.add('surprise-visible');
            surpriseBtn.textContent = '🎉 More Birthday Magic! 🎉';
            
            // Create confetti effect
            createConfetti();
            
            // Play celebration sound effect (visual feedback)
            celebrationEffect();
        } else {
            // Reset for another surprise
            surpriseContent.classList.remove('surprise-visible');
            surpriseContent.classList.add('surprise-hidden');
            surpriseBtn.textContent = '🎁 Click for Birthday Magic!';
        }
    });
    
    // Confetti animation
    function createConfetti() {
        const colors = ['#DA020E', '#FFE500', '#FF4444', '#FFF'];
        const confettiCount = 50;
        
        for (let i = 0; i < confettiCount; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.style.position = 'fixed';
                confetti.style.left = Math.random() * 100 + 'vw';
                confetti.style.top = '-10px';
                confetti.style.width = '10px';
                confetti.style.height = '10px';
                confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.borderRadius = '50%';
                confetti.style.pointerEvents = 'none';
                confetti.style.zIndex = '1000';
                confetti.style.animation = `fall ${Math.random() * 3 + 2}s linear forwards`;
                
                document.body.appendChild(confetti);
                
                // Remove confetti after animation
                setTimeout(() => {
                    if (confetti.parentNode) {
                        confetti.parentNode.removeChild(confetti);
                    }
                }, 5000);
            }, i * 50);
        }
    }
    
    // Add falling animation to CSS dynamically
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fall {
            to {
                transform: translateY(100vh) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    // Celebration effect
    function celebrationEffect() {
        const body = document.body;
        body.style.animation = 'none';
        setTimeout(() => {
            body.style.animation = 'celebrate 0.5s ease-in-out';
        }, 10);
    }
    
    // Add celebration animation
    const celebrationStyle = document.createElement('style');
    celebrationStyle.textContent = `
        @keyframes celebrate {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.02); }
        }
    `;
    document.head.appendChild(celebrationStyle);
    
    // Floating Manchester United themed elements
    function createFloatingElements() {
        const elements = ['⚽', '🔴', '👨‍💼', '🎂', '🎉'];
        
        setInterval(() => {
            const element = document.createElement('div');
            element.textContent = elements[Math.floor(Math.random() * elements.length)];
            element.style.position = 'fixed';
            element.style.left = Math.random() * 100 + 'vw';
            element.style.top = '100vh';
            element.style.fontSize = '2rem';
            element.style.pointerEvents = 'none';
            element.style.zIndex = '999';
            element.style.animation = 'floatUp 8s linear forwards';
            element.style.opacity = '0.7';
            
            document.body.appendChild(element);
            
            setTimeout(() => {
                if (element.parentNode) {
                    element.parentNode.removeChild(element);
                }
            }, 8000);
        }, 3000);
    }
    
    // Add floating animation
    const floatingStyle = document.createElement('style');
    floatingStyle.textContent = `
        @keyframes floatUp {
            from {
                transform: translateY(0) rotate(0deg);
                opacity: 0.7;
            }
            to {
                transform: translateY(-100vh) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(floatingStyle);
    
    // Start floating elements after page load
    setTimeout(createFloatingElements, 2000);
    
    // Interactive photo hover effect
    const unclePhoto = document.getElementById('uncle-photo');
    if (unclePhoto) {
        unclePhoto.addEventListener('mouseenter', function() {
            this.style.filter = 'sepia(100%) hue-rotate(320deg) saturate(200%)';
        });
        
        unclePhoto.addEventListener('mouseleave', function() {
            this.style.filter = 'none';
        });
        
        // Click effect on photo
        unclePhoto.addEventListener('click', function() {
            const messages = [
                "The Legend himself! 🏆",
                "Engineering genius! 🔧",
                "Red Devils forever! ⚽",
                "Birthday superstar! 🎂",
                "Uncle of the year! 👑"
            ];
            
            const randomMessage = messages[Math.floor(Math.random() * messages.length)];
            
            // Create temporary message
            const messageDiv = document.createElement('div');
            messageDiv.textContent = randomMessage;
            messageDiv.style.position = 'absolute';
            messageDiv.style.top = '50%';
            messageDiv.style.left = '50%';
            messageDiv.style.transform = 'translate(-50%, -50%)';
            messageDiv.style.background = '#DA020E';
            messageDiv.style.color = 'white';
            messageDiv.style.padding = '10px 20px';
            messageDiv.style.borderRadius = '20px';
            messageDiv.style.fontSize = '1.2rem';
            messageDiv.style.fontWeight = 'bold';
            messageDiv.style.zIndex = '1001';
            messageDiv.style.animation = 'popMessage 2s ease-out forwards';
            
            document.body.appendChild(messageDiv);
            
            setTimeout(() => {
                if (messageDiv.parentNode) {
                    messageDiv.parentNode.removeChild(messageDiv);
                }
            }, 2000);
        });
    }
    
    // Add pop message animation
    const popStyle = document.createElement('style');
    popStyle.textContent = `
        @keyframes popMessage {
            0% {
                transform: translate(-50%, -50%) scale(0);
                opacity: 0;
            }
            20% {
                transform: translate(-50%, -50%) scale(1.2);
                opacity: 1;
            }
            100% {
                transform: translate(-50%, -50%) scale(0);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(popStyle);
    
    // Birthday countdown or special message
    function displaySpecialMessage() {
        const now = new Date();
        const hour = now.getHours();
        
        let timeMessage = "";
        if (hour < 12) {
            timeMessage = "Good morning, Birthday Legend! ☀️";
        } else if (hour < 18) {
            timeMessage = "Good afternoon, Birthday Star! 🌟";
        } else {
            timeMessage = "Good evening, Birthday Champion! 🌙";
        }
        
        // Add time-based message to header
        const subtitle = document.querySelector('.subtitle');
        if (subtitle) {
            const originalText = subtitle.textContent;
            subtitle.textContent = timeMessage;
            
            setTimeout(() => {
                subtitle.textContent = originalText;
            }, 3000);
        }
    }
    
    // Display special message after 1 second
    setTimeout(displaySpecialMessage, 1000);
    
    // Add some Manchester United chants (text animations)
    const chants = [
        "Glory Glory Man United! 🔴",
        "We are United! ⚽",
        "Happy Birthday Legend! 🎂",
        "Engineering Excellence! 🔧"
    ];
    
    function showRandomChant() {
        const chant = chants[Math.floor(Math.random() * chants.length)];
        const chantDiv = document.createElement('div');
        chantDiv.textContent = chant;
        chantDiv.style.position = 'fixed';
        chantDiv.style.top = '20px';
        chantDiv.style.right = '20px';
        chantDiv.style.background = 'rgba(218, 2, 14, 0.9)';
        chantDiv.style.color = 'white';
        chantDiv.style.padding = '10px 15px';
        chantDiv.style.borderRadius = '15px';
        chantDiv.style.fontSize = '1rem';
        chantDiv.style.fontWeight = 'bold';
        chantDiv.style.zIndex = '1000';
        chantDiv.style.animation = 'slideInRight 3s ease-out forwards';
        
        document.body.appendChild(chantDiv);
        
        setTimeout(() => {
            if (chantDiv.parentNode) {
                chantDiv.parentNode.removeChild(chantDiv);
            }
        }, 3000);
    }
    
    // Add slide in animation
    const slideStyle = document.createElement('style');
    slideStyle.textContent = `
        @keyframes slideInRight {
            0% {
                transform: translateX(100%);
                opacity: 0;
            }
            20% {
                transform: translateX(0);
                opacity: 1;
            }
            80% {
                transform: translateX(0);
                opacity: 1;
            }
            100% {
                transform: translateX(100%);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(slideStyle);
    
    // Show random chants every 10 seconds
    setInterval(showRandomChant, 10000);
    
    console.log("🎉 Happy Birthday Uncle! The website is ready to celebrate! 🎂");
});