/**
 * Simple Domain Checker for Spanish Version
 * Checks exact domain availability using WHOIS
 */

(function () {
    'use strict';

    // Disable WHMCS loading modal
    if (window.WHMCS) {
        window.WHMCS.utils = window.WHMCS.utils || {};
        window.WHMCS.utils.showModalLoading = function() {};
        window.WHMCS.utils.hideModalLoading = function() {};
    }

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
                console.error('Formulario de búsqueda de dominio no encontrado');
                return;
            }

            // Disable WHMCS on this form
            if (this.form) {
                this.form.setAttribute('data-no-whmcs', 'true');
                this.form.onsubmit = null;
            }

            // Create result container
            this.createResultContainer();

            // Remove all existing event listeners by cloning the form
            const newForm = this.form.cloneNode(true);
            this.form.parentNode.replaceChild(newForm, this.form);
            this.form = newForm;
            this.input = this.form.querySelector('.domain-input');
            this.submitBtn = this.form.querySelector('.domain-submit-btn');

            // Add our event listener
            this.form.addEventListener('submit', (e) => {
                e.preventDefault();
                e.stopPropagation();
                e.stopImmediatePropagation();
                this.checkDomain();
                return false;
            });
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
            // Very simple validation - just check basic format
            // Must have at least one dot and valid characters
            const domainRegex = /^[a-z0-9][a-z0-9-]*(\.[a-z0-9][a-z0-9-]*)+$/i;
            
            const isValid = domainRegex.test(domain) && 
                           domain.length >= 3 && 
                           domain.length <= 253 &&
                           !domain.includes('..') &&
                           !domain.includes('--');
            
            return isValid;
        }

        async checkDomain() {
            if (this.isChecking) return;

            const domain = this.input.value.trim().toLowerCase();

            if (!domain) {
                this.showError('Por favor ingrese un nombre de dominio');
                return;
            }

            if (!this.validateDomain(domain)) {
                this.showError('Por favor ingrese un dominio válido (ej. tuempresa.com)');
                return;
            }

            this.isChecking = true;
            this.showLoading(domain);

            try {
                const isAvailable = await this.checkWithHRD(domain);
                this.showResult(domain, isAvailable);
            } catch (error) {
                console.error('Domain check error:', error);
                this.showError('No se puede verificar la disponibilidad del dominio. Inténtelo de nuevo.');
            } finally {
                this.isChecking = false;
            }
        }

        async checkWithHRD(domain) {
            // Use WHOIS-based checker with timeout
            try {
                const controller = new AbortController();
                const timeoutId = setTimeout(() => controller.abort(), 15000); // 15 second timeout
                
                const response = await fetch('check-domain-whois.php', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        domain: domain
                    }),
                    signal: controller.signal
                });
                
                clearTimeout(timeoutId);
                
                if (!response.ok) {
                    throw new Error(`API error: ${response.status}`);
                }
                
                const data = await response.json();
                console.log('WHOIS Response:', data);
                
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
                    border-radius: 12px;
                    padding: 40px;
                    text-align: center;
                    box-shadow: 0 4px 20px rgba(7, 116, 255, 0.1);
                ">
                    <div style="
                        border: 4px solid #E9EDFF;
                        border-top: 4px solid #0774FF;
                        border-radius: 50%;
                        width: 60px;
                        height: 60px;
                        animation: spin 1s linear infinite;
                        margin: 0 auto 20px;
                    "></div>
                    <h3 style="color: #2D3C58; font-size: 20px; margin: 0 0 10px 0; font-weight: 600;">
                        Verificando disponibilidad...
                    </h3>
                    <p style="color: #6B7280; font-size: 16px; margin: 0;">
                        <strong style="color: #0774FF;">${domain}</strong>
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
                        background: linear-gradient(135deg, #EBF5FF 0%, #D6EAFF 100%);
                        border: 3px solid #0774FF;
                        border-radius: 12px;
                        padding: 40px;
                        text-align: center;
                        box-shadow: 0 10px 40px rgba(7, 116, 255, 0.15);
                        animation: slideIn 0.5s ease;
                    ">
                        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" style="margin: 0 auto 20px;">
                            <circle cx="32" cy="32" r="32" fill="#0774FF" opacity="0.1"/>
                            <path d="M20 32l8 8 16-16" stroke="#0774FF" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                        <h3 style="color: #0774FF; font-size: 28px; margin: 0 0 15px 0; font-weight: 700;">
                            ¡Dominio Disponible!
                        </h3>
                        <p style="color: #2D3C58; font-size: 22px; margin: 0 0 30px 0; font-weight: 600;">
                            ${domain}
                        </p>
                        <a href="https://stackweb.pl/cart.php?a=add&domain=register&query=${domain}" 
                           target="_blank"
                           style="
                            display: inline-block;
                            padding: 14px 40px;
                            background: #0774FF;
                            color: white;
                            text-decoration: none;
                            border-radius: 8px;
                            font-weight: 700;
                            font-size: 16px;
                            text-transform: uppercase;
                            letter-spacing: 0.5px;
                            box-shadow: 0 4px 15px rgba(7, 116, 255, 0.3);
                            transition: all 0.3s;
                        " onmouseover="this.style.background='#0558cc'; this.style.transform='translateY(-2px)'; this.style.boxShadow='0 6px 20px rgba(7, 116, 255, 0.4)';"
                           onmouseout="this.style.background='#0774FF'; this.style.transform=''; this.style.boxShadow='0 4px 15px rgba(7, 116, 255, 0.3)';">
                            Registrar Ahora →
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
                    </style>
                `;
            } else {
                this.resultContainer.innerHTML = `
                    <div style="
                        background: linear-gradient(135deg, #FFF5F5 0%, #FFE5E5 100%);
                        border: 3px solid #EF4444;
                        border-radius: 12px;
                        padding: 40px;
                        text-align: center;
                        box-shadow: 0 10px 40px rgba(239, 68, 68, 0.15);
                        animation: slideIn 0.5s ease;
                    ">
                        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" style="margin: 0 auto 20px;">
                            <circle cx="32" cy="32" r="32" fill="#EF4444" opacity="0.1"/>
                            <path d="M24 24l16 16M40 24L24 40" stroke="#EF4444" stroke-width="4" stroke-linecap="round"/>
                        </svg>
                        <h3 style="color: #EF4444; font-size: 28px; margin: 0 0 15px 0; font-weight: 700;">
                            Dominio Ocupado
                        </h3>
                        <p style="color: #2D3C58; font-size: 22px; margin: 0 0 20px 0; font-weight: 600; text-decoration: line-through; opacity: 0.7;">
                            ${domain}
                        </p>
                        <p style="color: #6B7280; font-size: 15px; margin: 0 0 30px 0;">
                            Este dominio ya está registrado
                        </p>
                        <a href="https://stackweb.pl/cart.php?a=add&domain=transfer&query=${domain}" 
                           target="_blank"
                           style="
                            display: inline-block;
                            padding: 14px 40px;
                            background: white;
                            color: #0774FF;
                            text-decoration: none;
                            border: 2px solid #0774FF;
                            border-radius: 8px;
                            font-weight: 700;
                            font-size: 16px;
                            text-transform: uppercase;
                            letter-spacing: 0.5px;
                            transition: all 0.3s;
                        " onmouseover="this.style.background='#0774FF'; this.style.color='white';"
                           onmouseout="this.style.background='white'; this.style.color='#0774FF';">
                            Transferir Dominio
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
                    </style>
                `;
            }
        }

        showError(message) {
            this.resultContainer.style.display = 'block';
            this.resultContainer.innerHTML = `
                <div style="
                    background: #FFF9E6;
                    border: 2px solid #F59E0B;
                    border-radius: 12px;
                    padding: 30px;
                    text-align: center;
                    animation: slideIn 0.5s ease;
                    box-shadow: 0 4px 15px rgba(245, 158, 11, 0.1);
                ">
                    <svg width="56" height="56" viewBox="0 0 24 24" fill="none" style="margin-bottom: 15px;">
                        <circle cx="12" cy="12" r="10" stroke="#F59E0B" stroke-width="2"/>
                        <path d="M12 8v4M12 16h.01" stroke="#F59E0B" stroke-width="2" stroke-linecap="round"/>
                    </svg>
                    <h3 style="color: #D97706; margin: 0 0 10px 0; font-size: 20px; font-weight: 600;">
                        Aviso
                    </h3>
                    <p style="color: #6B7280; margin: 0; font-size: 16px;">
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
