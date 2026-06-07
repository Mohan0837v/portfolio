/**
 * DevSecOps Portfolio Interactivity
 * Author: Mohan V
 */

document.addEventListener('DOMContentLoaded', () => {
    initMobileNav();
    initTypewriter();
    initTerminal();
    initSkillsFilter();
    initFooter();
});

/* 1. Mobile Navigation Toggle */
function initMobileNav() {
    const toggle = document.querySelector('.mobile-nav-toggle');
    const overlay = document.querySelector('.mobile-nav-overlay');
    const links = document.querySelectorAll('.mobile-link');
    
    if (!toggle || !overlay) return;

    toggle.addEventListener('click', () => {
        const isActive = overlay.classList.contains('active');
        if (isActive) {
            overlay.classList.remove('active');
            toggle.classList.remove('active');
            document.body.style.overflow = '';
        } else {
            overlay.classList.add('active');
            toggle.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    });

    links.forEach(link => {
        link.addEventListener('click', () => {
            overlay.classList.remove('active');
            toggle.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

/* 2. Typewriter Effect for Subtitle */
function initTypewriter() {
    const textEl = document.querySelector('.typewriter-text');
    if (!textEl) return;

    const words = JSON.parse(textEl.getAttribute('data-words') || '[]');
    let wordIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let delay = 150;

    function type() {
        const currentWord = words[wordIdx];
        
        if (isDeleting) {
            textEl.textContent = currentWord.substring(0, charIdx - 1);
            charIdx--;
            delay = 50;
        } else {
            textEl.textContent = currentWord.substring(0, charIdx + 1);
            charIdx++;
            delay = 100;
        }

        if (!isDeleting && charIdx === currentWord.length) {
            isDeleting = true;
            delay = 2000; // Hold full word
        } else if (isDeleting && charIdx === 0) {
            isDeleting = false;
            wordIdx = (wordIdx + 1) % words.length;
            delay = 500; // Wait before next word
        }

        setTimeout(type, delay);
    }

    type();
}

/* 3. Interactive Terminal Simulator */
function initTerminal() {
    const terminalOutput = document.getElementById('terminal-output');
    const terminalInput = document.getElementById('terminal-input');
    const terminalCard = document.getElementById('terminal-card');
    
    if (!terminalOutput || !terminalInput) return;

    // Focus input on terminal card click
    terminalCard.addEventListener('click', () => {
        terminalInput.focus();
    });

    // Handle enter key press
    terminalInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const command = terminalInput.value.trim().toLowerCase();
            processCommand(command);
            terminalInput.value = '';
        }
    });

    function addLine(htmlContent, delay = 0) {
        const line = document.createElement('div');
        line.className = 'terminal-line';
        line.innerHTML = htmlContent;
        terminalOutput.appendChild(line);
        terminalOutput.scrollTop = terminalOutput.scrollHeight;
    }

    function processCommand(cmd) {
        // Output prompt command
        addLine(`<span class="terminal-prompt">guest@mohan-v:~$</span> ${escapeHTML(cmd)}`);
        
        if (cmd === '') return;

        const parts = cmd.split(' ');
        const mainCmd = parts[0];

        switch (mainCmd) {
            case 'help':
                addLine(`Available Commands:
  <span class="text-accent">help</span>        - Display this menu
  <span class="text-accent">about</span>       - Bio description
  <span class="text-accent">skills</span>      - List core expertise categories
  <span class="text-accent">experience</span>  - View professional job history
  <span class="text-accent">projects</span>    - Showcase core builds
  <span class="text-accent">contact</span>     - Display communication endpoints
  <span class="text-accent">resume</span>      - Download ATS resume PDF
  <span class="text-accent">clear</span>       - Wipe terminal log
  <span class="text-accent">sudo</span>        - Execute privileged operations`);
                break;

            case 'about':
                addLine(`Final-year Computer Science B.E. student specializing in cybersecurity integration, DevOps, and Linux platforms. Highly passionate about open-source contribution and IAM integrations.`);
                break;

            case 'skills':
                addLine(`Expertise Frameworks:
  [<span class="text-accent">Security & IAM</span>]      - Authentik SSO, OAuth2/OIDC, SAML 2.0, API Security, MFA
  [<span class="text-accent">DevOps & System</span>]    - Docker, Git, CI/CD, Linux CLI, DNS records (MX, SPF, DMARC)
  [<span class="text-accent">Programming</span>]       - Python, Bash scripting, HTML/CSS, SQL
  [<span class="text-accent">Cybersecurity</span>]     - Network scanning (Nmap), Wireshark, OSINT, CTFs`);
                break;

            case 'experience':
                addLine(`Professional History:
  * <span class="text-accent">Security & IAM Intern</span> at Sagasoft (July 2025 - Present)
    - Set up SAML/OAuth2 SSOs for 10+ enterprise services (GitLab, Odoo, Miro).
    - Designed custom TOTP rotation authorization flows in Authentik.
    - Configured secure DNS records (SPF, DKIM, DMARC) for enterprise mail servers.`);
                break;

            case 'projects':
                addLine(`Build Registry:
  1. <span class="text-accent">AIOS — AI-Powered Linux OS</span> (Aug 2025 - Present)
     - Custom Ubuntu build using Cubic, Ollama LLM scripting, custom GRUB.
  2. <span class="text-accent">Domain Register & DNS Setup Automator</span> (2025)
     - ResellerClub API domain search and auto nameserver mapping.`);
                break;

            case 'contact':
                addLine(`Communication channels:
  * Email: <span class="text-success">mohanv.work@gmail.com</span>
  * Phone: <span class="text-success">+91 6369769852</span>
  * GitHub: <span class="text-success">github.com/Mohan0837v</span>
  * LinkedIn: <span class="text-success">linkedin.com/in/mohan0v</span>`);
                break;

            case 'resume':
                addLine(`<span class="text-success">Triggering download for Mohan_V_Resume.pdf...</span>`);
                const downloadLink = document.createElement('a');
                downloadLink.href = 'Mohan_V_Resume.pdf';
                downloadLink.download = 'Mohan_V_Resume.pdf';
                document.body.appendChild(downloadLink);
                downloadLink.click();
                document.body.removeChild(downloadLink);
                break;

            case 'clear':
                terminalOutput.innerHTML = '';
                break;

            case 'sudo':
                if (parts.length > 1) {
                    addLine(`guest is not in the sudoers file. This incident will be reported.`);
                } else {
                    addLine(`Usage: sudo [command]`);
                }
                break;

            default:
                addLine(`command not found: ${escapeHTML(mainCmd)}. Type <span class="text-accent">help</span> to view options.`);
        }
    }

    function escapeHTML(str) {
        return str.replace(/[&<>'"]/g, 
            tag => ({
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                "'": '&#39;',
                '"': '&quot;'
            }[tag] || tag)
        );
    }
}

/* 4. Skills Categorization Filter */
function initSkillsFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const skillCards = document.querySelectorAll('.skill-category-card');

    if (filterButtons.length === 0) return;

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from other buttons
            filterButtons.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            skillCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    card.classList.remove('fade-out');
                } else {
                    card.classList.add('fade-out');
                }
            });
        });
    });
}

/* 5. Footer Auto Year */
function initFooter() {
    const yearEl = document.getElementById('footer-year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
}
