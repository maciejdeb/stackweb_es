/**
 * Simple Domain Checker for Polish Version
 * Checks exact domain availability using HRD.pl API
 */

(function () {
    'use strict';

    // HRD.pl API Configuration
    const HRD_API = {
        endpoint: 'https://api.hrd.pl/domain/check',
        username: 'Cloudplatformadlab', // Replace with your HRD.pl username
        password: '5UyeWkyI8zaM58qZVn6Y!1'  // Replace with your HRD.pl password
    };

    class SimpleDomainChecker {
        constructor() {
            this.form = document.querySelector('.domain-search-form');
            this.input = document.querySelector('.domain-input');
            this.submitBtn = document.querySelector('.domain-submit-btn');
            this.isChecking = false;

            this.init();
        }

        init() {
            if (!this.form || !this.input) {
                console.error('Formularz wyszukiwania domeny nie został znaleziony');
                return;
            }

            // Create result container
            this.createResultContainer();

            // Prevent default form submission
            this.form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.checkDomain();
            });

            console.log('✅ Prosty checker domen zainicjalizowany');
        }

        createResultContainer() {
            // Check if result container already exists
            let resultContainer = document.querySelector('.domain-check-result');

            if (!resultContainer) {
                resultContainer = document.createElement('div');
                resultContainer.className = 'domain-check-result';
                resultContainer.style.cssText = `
                    margin-top: 30px;
                    display: none;
                `;

                // Insert after form
                this.form.parentElement.appendChild(resultContainer);
            }

            this.resultContainer = resultContainer;
        }

        validateDomain(domain) {
            // Basic domain validation: name.tld
            const domainRegex = /^[a-zA-Z0-9][a-zA-Z0-9-]{0,61}[a-zA-Z0-9]?\.[a-zA-Z]{2,}$/;
            return domainRegex.test(domain);
        }

        async checkDomain() {
            if (this.isChecking) return;

            const domain = this.input.value.trim().toLowerCase();

            if (!domain) {
                this.showError('Proszę wpisać nazwę domeny');
                return;
            }

            if (!this.validateDomain(domain)) {
                this.showError('Proszę wpisać poprawną domenę (np. firmass1.pl)');
                return;
            }

            this.isChecking = true;
            this.showLoading(domain);

            try {
                const isAvailable = await this.checkWithHRD(domain);
                this.showResult(domain, isAvailable);
            } catch (error) {
                console.error('Błąd sprawdzania domeny:', error);
                this.showError('Nie można sprawdzić dostępności domeny. Spróbuj ponownie.');
            } finally {
                this.isChecking = false;
            }
        }

        async checkWithHRD(domain) {
            // Use WHOIS-based checker
            try {
                const response = await fetch('check-domain-whois.php', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        domain: domain
                    })
                });
                
                if (!response.ok) {
                    throw new Error(`API error: ${response.status}`);
                }
                
                const data = await response.json();
                
                console.log('Domain Check Response:', data);
                
                // Check if domain is available
                return data.available === true;
                
            } catch (error) {
                console.error('Domain Check Error:', error);
                throw error;
            }
            
        }

        // Mock function for testing without API
        mockCheck(domain) {
            return new Promise((resolve) => {
                setTimeout(() => {
                    // Simulate: domains with numbers are usually available
                    const hasNumber = /\d/.test(domain);
                    const isAvailable = hasNumber || Math.random() > 0.7;
                    resolve(isAvailable);
                }, 1000);
            });
        }

        showLoading(domain) {
            this.resultContainer.style.display = 'block';
            this.resultContainer.innerHTML = `
                <div style="
                    background: white;
                    border: 2px solid #E9EDFF;
                    border-radius: 16px;
                    padding: 40px;
                    text-align: center;
                    box-shadow: 0 4px 20px rgba(0,0,0,0.08);
                ">
                    <div style="
                        border: 4px solid #f3f3f3;
                        border-top: 4px solid #0774FF;
                        border-radius: 50%;
                        width: 60px;
                        height: 60px;
                        animation: spin 1s linear infinite;
                        margin: 0 auto 20px;
                    "></div>
                    <h3 style="color: #2D3C58; font-size: 20px; margin: 0 0 10px 0;">
                        Sprawdzanie dostępności...
                    </h3>
                    <p style="color: #4C5671; font-size: 16px; margin: 0;">
                        <strong>${domain}</strong>
                    </p>
                </div>
                <style>
                    @keyframes spin {
                        0% { transform: rotate(0deg); }
                        100% { transform: rotate(360deg); }
                    }
                </style>
            `;

            // Scroll to result
            this.resultContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }

        showResult(domain, isAvailable) {
            if (isAvailable) {
                this.resultContainer.innerHTML = `
                    <div style="
                        background: linear-gradient(135deg, #E8F5E9 0%, #C8E6C9 100%);
                        border: 3px solid #26CF4B;
                        border-radius: 16px;
                        padding: 40px;
                        text-align: center;
                        box-shadow: 0 10px 40px rgba(38, 207, 75, 0.2);
                        animation: slideIn 0.5s ease;
                    ">
                        <h3 style="color: #1B5E20; font-size: 32px; margin: 0 0 20px 0; font-weight: 700;">
                            Domena dostępna!
                        </h3>
                        <p style="color: #2E7D32; font-size: 24px; margin: 0 0 40px 0; font-weight: 600;">
                            ${domain}
                        </p>
                        <a href="https://stackweb.pl/cart.php?a=add&domain=register&query=${domain}" 
                           target="_blank"
                           style="
                            display: inline-block;
                            padding: 16px 50px;
                            background: #26CF4B;
                            color: white;
                            text-decoration: none;
                            border-radius: 12px;
                            font-weight: 700;
                            font-size: 18px;
                            box-shadow: 0 4px 15px rgba(38, 207, 75, 0.4);
                            transition: all 0.3s;
                        " onmouseover="this.style.background='#1B8A33'; this.style.transform='translateY(-2px)'; this.style.boxShadow='0 6px 20px rgba(38, 207, 75, 0.5)';"
                           onmouseout="this.style.background='#26CF4B'; this.style.transform=''; this.style.boxShadow='0 4px 15px rgba(38, 207, 75, 0.4)';">
                            Zarejestruj teraz →
                        </a>
                    </div>
                    <style>
                        @keyframes slideIn {
                            from {
                                opacity: 0;
                                transform: translateY(20px);
                            }
                            to {
                                opacity: 1;
                                transform: translateY(0);
                            }
                        }
                        @keyframes scaleIn {
                            from {
                                transform: scale(0);
                            }
                            to {
                                transform: scale(1);
                            }
                        }
                    </style>
                `;
            } else {
                this.resultContainer.innerHTML = `
                    <div style="
                        background: linear-gradient(135deg, #FFEBEE 0%, #FFCDD2 100%);
                        border: 3px solid #FF0003;
                        border-radius: 16px;
                        padding: 40px;
                        text-align: center;
                        box-shadow: 0 10px 40px rgba(255, 0, 3, 0.2);
                        animation: slideIn 0.5s ease;
                    ">
                        <h3 style="color: #B71C1C; font-size: 32px; margin: 0 0 20px 0; font-weight: 700;">
                            Domena zajęta
                        </h3>
                        <p style="color: #C62828; font-size: 24px; margin: 0 0 30px 0; font-weight: 600; text-decoration: line-through;">
                            ${domain}
                        </p>
                        <p style="color: #666; font-size: 16px; margin: 0 0 30px 0;">
                            Ta domena jest już zarejestrowana
                        </p>
                        <a href="https://stackweb.pl/cart.php?a=add&domain=transfer&query=${domain}" 
                           target="_blank"
                           style="
                            display: inline-block;
                            padding: 16px 50px;
                            background: white;
                            color: #FF0003;
                            text-decoration: none;
                            border: 2px solid #FF0003;
                            border-radius: 12px;
                            font-weight: 700;
                            font-size: 18px;
                            transition: all 0.3s;
                        " onmouseover="this.style.background='#FF0003'; this.style.color='white';"
                           onmouseout="this.style.background='white'; this.style.color='#FF0003';">
                            Transfer domeny
                        </a>
                    </div>
                    <style>
                        @keyframes slideIn {
                            from {
                                opacity: 0;
                                transform: translateY(20px);
                            }
                            to {
                                opacity: 1;
                                transform: translateY(0);
                            }
                        }
                        @keyframes scaleIn {
                            from {
                                transform: scale(0);
                            }
                            to {
                                transform: scale(1);
                            }
                        }
                    </style>
                `;
            }
        }

        showError(message) {
            this.resultContainer.style.display = 'block';
            this.resultContainer.innerHTML = `
                <div style="
                    background: #FFF3E0;
                    border: 2px solid #FF9800;
                    border-radius: 16px;
                    padding: 30px;
                    text-align: center;
                    animation: slideIn 0.5s ease;
                ">
                    <svg width="50" height="50" viewBox="0 0 24 24" fill="none" style="margin-bottom: 15px;">
                        <circle cx="12" cy="12" r="10" stroke="#FF9800" stroke-width="2"/>
                        <path d="M12 8v4M12 16h.01" stroke="#FF9800" stroke-width="2" stroke-linecap="round"/>
                    </svg>
                    <h3 style="color: #E65100; margin: 0 0 10px 0; font-size: 20px;">
                        Uwaga
                    </h3>
                    <p style="color: #666; margin: 0; font-size: 16px;">
                        ${message}
                    </p>
                </div>
                <style>
                    @keyframes slideIn {
                        from {
                            opacity: 0;
                            transform: translateY(20px);
                        }
                        to {
                            opacity: 1;
                            transform: translateY(0);
                        }
                    }
                </style>
            `;
        }
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            new SimpleDomainChecker();
        });
    } else {
        new SimpleDomainChecker();
    }

})();
