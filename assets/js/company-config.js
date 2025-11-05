/**
 * StackWeb Company Information Configuration
 * 
 * This file contains all company-specific information used across legal policies
 * and website content. All fields marked with [PLACEHOLDER] must be filled in
 * before launching the website.
 * 
 * IMPORTANT: Review and update all placeholder values before going live!
 * 
 * Requirements: 6.1, 6.2, 6.3, 6.4, 10.1, 10.2
 */

const COMPANY_CONFIG = {
    /**
     * Basic Company Information
     * Required for: All legal documents, Impressum (DE), Terms of Service
     */
    company: {
        // Legal registered name of the company
        legalName: "[COMPANY LEGAL NAME - e.g., StackWeb Hosting Ltd.]",
        
        // Trading name (if different from legal name)
        tradingName: "StackWeb",
        
        // Company registration number (Companies House number for UK)
        registrationNumber: "[COMPANY REGISTRATION NUMBER - e.g., 12345678]",
        
        // VAT/Tax identification number
        vatNumber: "[VAT NUMBER - e.g., GB123456789]",
        
        // Trade register details (required for German Impressum)
        tradeRegister: {
            court: "[REGISTER COURT - e.g., Amtsgericht München]",
            number: "[REGISTER NUMBER - e.g., HRB 123456]"
        }
    },

    /**
     * Registered Office Address
     * Required for: Impressum (DE), Privacy Policy, Terms of Service, Contact pages
     */
    address: {
        street: "[STREET ADDRESS - e.g., 123 High Street]",
        city: "[CITY - e.g., London]",
        postcode: "[POSTCODE - e.g., SW1A 1AA]",
        country: "[COUNTRY - e.g., United Kingdom]",
        
        // Full formatted address for display
        formatted: "[FULL ADDRESS - e.g., 123 High Street, London, SW1A 1AA, United Kingdom]"
    },

    /**
     * Contact Information
     * Required for: All legal documents, Contact pages, Footer
     */
    contact: {
        // General business email
        email: "info@stackweb.co.uk",
        
        // Data protection / privacy specific email (GDPR requirement)
        dataProtection: "privacy@stackweb.co.uk",
        
        // Support email
        support: "support@stackweb.co.uk",
        
        // Abuse reporting email (required for AUP)
        abuse: "abuse@stackweb.co.uk",
        
        // Business phone number
        phone: "[PHONE NUMBER - e.g., +44 20 1234 5678]",
        
        // Website URL
        website: "https://stackweb.co.uk"
    },

    /**
     * Legal Representatives
     * Required for: German Impressum, Terms of Service
     */
    representatives: {
        // Managing directors or authorized representatives
        directors: "[MANAGING DIRECTORS - e.g., John Smith, Jane Doe]",
        
        // Person responsible for content (German: Verantwortlich für den Inhalt)
        contentResponsible: "[NAME AND ADDRESS - e.g., John Smith, 123 High Street, London]"
    },

    /**
     * Data Protection Officer (if applicable)
     * Required if: Company processes large amounts of personal data
     * Optional but recommended for hosting companies
     */
    dataProtectionOfficer: {
        name: "[DPO NAME - or 'N/A' if not applicable]",
        email: "[DPO EMAIL - or use privacy@stackweb.co.uk]",
        address: "[DPO ADDRESS - or use company address]"
    },

    /**
     * Supervisory Authorities by Jurisdiction
     * Required for: Privacy Policy (GDPR requirement)
     * These are pre-filled with correct information
     */
    supervisoryAuthorities: {
        // United Kingdom
        uk: {
            name: "Information Commissioner's Office (ICO)",
            address: "Wycliffe House, Water Lane, Wilmslow, Cheshire SK9 5AF",
            website: "https://ico.org.uk",
            email: "casework@ico.org.uk",
            phone: "+44 303 123 1113"
        },
        
        // Poland
        pl: {
            name: "Urząd Ochrony Danych Osobowych (UODO)",
            address: "ul. Stawki 2, 00-193 Warszawa, Poland",
            website: "https://uodo.gov.pl",
            email: "kancelaria@uodo.gov.pl",
            phone: "+48 22 531 03 00"
        },
        
        // Germany
        de: {
            name: "Der Bundesbeauftragte für den Datenschutz und die Informationsfreiheit (BfDI)",
            address: "Graurheindorfer Str. 153, 53117 Bonn, Germany",
            website: "https://www.bfdi.bund.de",
            email: "poststelle@bfdi.bund.de",
            phone: "+49 228 997799-0"
        },
        
        // Spain
        es: {
            name: "Agencia Española de Protección de Datos (AEPD)",
            address: "C/ Jorge Juan, 6, 28001 Madrid, Spain",
            website: "https://www.aepd.es",
            email: "internacional@aepd.es",
            phone: "+34 91 266 35 17"
        }
    },

    /**
     * Business Details
     * Required for: Terms of Service, About pages
     */
    business: {
        // Year company was established
        establishedYear: "[YEAR - e.g., 2020]",
        
        // Business description
        description: "StackWeb provides reliable and affordable web hosting solutions including shared hosting, VPS hosting, dedicated servers, and domain registration services.",
        
        // Primary business activities
        activities: [
            "Web Hosting Services",
            "Domain Registration",
            "SSL Certificates",
            "Email Hosting",
            "Cloud Services"
        ]
    },

    /**
     * Service Level Agreements
     * Required for: Terms of Service
     */
    sla: {
        // Uptime guarantee percentage
        uptimeGuarantee: "[UPTIME % - e.g., 99.9%]",
        
        // Support response time
        supportResponseTime: "[RESPONSE TIME - e.g., 24 hours]",
        
        // Backup frequency
        backupFrequency: "[BACKUP SCHEDULE - e.g., Daily automated backups]"
    },

    /**
     * Payment and Billing Information
     * Required for: Terms of Service, Refund Policy
     */
    billing: {
        // Accepted payment methods
        paymentMethods: [
            "Credit Card (Visa, Mastercard, American Express)",
            "PayPal",
            "Bank Transfer",
            "[OTHER METHODS]"
        ],
        
        // Billing cycles available
        billingCycles: ["Monthly", "Quarterly", "Annually", "Biennially"],
        
        // Currency
        currency: "GBP",
        
        // Money-back guarantee period (in days)
        moneyBackGuarantee: "[DAYS - e.g., 30]",
        
        // Refund processing time
        refundProcessingTime: "[TIMEFRAME - e.g., 5-10 business days]"
    },

    /**
     * Third-Party Service Providers
     * Required for: Privacy Policy (GDPR requirement to list data processors)
     */
    thirdPartyServices: [
        {
            name: "Stripe",
            purpose: "Payment processing",
            dataShared: "Payment information, billing address",
            location: "United States (EU-US Data Privacy Framework certified)",
            privacyPolicy: "https://stripe.com/privacy"
        },
        {
            name: "PayPal",
            purpose: "Payment processing",
            dataShared: "Payment information, email address",
            location: "United States (EU-US Data Privacy Framework certified)",
            privacyPolicy: "https://www.paypal.com/privacy"
        },
        {
            name: "[EMAIL SERVICE PROVIDER]",
            purpose: "Transactional emails (order confirmations, password resets)",
            dataShared: "Email address, name",
            location: "[LOCATION]",
            privacyPolicy: "[URL]"
        },
        {
            name: "[ANALYTICS PROVIDER - if used]",
            purpose: "Website analytics (requires user consent)",
            dataShared: "IP address (anonymized), browsing behavior",
            location: "[LOCATION]",
            privacyPolicy: "[URL]"
        }
        // Add more third-party services as needed
    ],

    /**
     * Data Retention Periods
     * Required for: Privacy Policy (GDPR requirement)
     */
    dataRetention: {
        // Customer account data
        accountData: "[PERIOD - e.g., Duration of service + 7 years for tax purposes]",
        
        // Transaction records
        transactionRecords: "[PERIOD - e.g., 7 years (legal requirement)]",
        
        // Support tickets
        supportTickets: "[PERIOD - e.g., 3 years]",
        
        // Marketing consent records
        marketingConsent: "[PERIOD - e.g., Until consent is withdrawn]",
        
        // Server logs
        serverLogs: "[PERIOD - e.g., 90 days]",
        
        // Backup data
        backupData: "[PERIOD - e.g., 30 days]"
    },

    /**
     * Security Measures
     * Required for: Privacy Policy, Terms of Service
     */
    security: {
        measures: [
            "SSL/TLS encryption for all data transmission",
            "Encrypted data storage",
            "Regular security audits and penetration testing",
            "Access controls and authentication",
            "Firewall protection",
            "DDoS protection",
            "Regular software updates and patches",
            "[ADD OTHER SECURITY MEASURES]"
        ]
    },

    /**
     * Dispute Resolution
     * Required for: Terms of Service, German Impressum
     */
    disputeResolution: {
        // Governing law
        governingLaw: "[JURISDICTION - e.g., England and Wales]",
        
        // Jurisdiction for legal disputes
        jurisdiction: "[COURTS - e.g., Courts of England and Wales]",
        
        // Alternative dispute resolution (required for EU)
        adr: {
            // EU Online Dispute Resolution platform
            euODR: "https://ec.europa.eu/consumers/odr",
            
            // Willingness to participate in ADR
            willingToParticipate: "[YES/NO]",
            
            // Consumer arbitration board (if applicable)
            arbitrationBoard: "[NAME AND URL - or 'Not applicable']"
        }
    },

    /**
     * Cookie Information
     * Required for: Cookie Policy, Cookie Consent Banner
     */
    cookies: {
        // Cookie consent storage duration
        consentDuration: 365, // days
        
        // Cookie categories used
        categories: {
            essential: {
                enabled: true,
                description: "Required for basic website functionality",
                canDisable: false
            },
            analytics: {
                enabled: false, // Requires consent
                description: "Help us understand how visitors use our website",
                canDisable: true
            },
            marketing: {
                enabled: false, // Requires consent
                description: "Used to deliver personalized advertisements",
                canDisable: true
            }
        }
    },

    /**
     * Legal Document Metadata
     * Used for version tracking and updates
     */
    legal: {
        // Last review date (update when policies are reviewed)
        lastReviewDate: "[DATE - e.g., 2025-01-19]",
        
        // Effective date of current policies
        effectiveDate: "[DATE - e.g., 2025-02-01]",
        
        // Policy version
        version: "1.0",
        
        // Next scheduled review date
        nextReviewDate: "[DATE - e.g., 2025-07-19]"
    }
};

/**
 * Helper function to get formatted company address
 * @returns {string} Formatted address string
 */
function getFormattedAddress() {
    const addr = COMPANY_CONFIG.address;
    return `${addr.street}, ${addr.city}, ${addr.postcode}, ${addr.country}`;
}

/**
 * Helper function to get supervisory authority by country code
 * @param {string} countryCode - Two-letter country code (uk, pl, de, es)
 * @returns {object} Supervisory authority information
 */
function getSupervisoryAuthority(countryCode) {
    return COMPANY_CONFIG.supervisoryAuthorities[countryCode.toLowerCase()] || null;
}

/**
 * Helper function to check if a field is still a placeholder
 * @param {string} value - Value to check
 * @returns {boolean} True if value is a placeholder
 */
function isPlaceholder(value) {
    return typeof value === 'string' && value.startsWith('[') && value.endsWith(']');
}

/**
 * Validation function to check if all required fields are filled
 * Run this before going live to ensure no placeholders remain
 * @returns {object} Validation result with status and missing fields
 */
function validateCompanyConfig() {
    const missingFields = [];
    
    // Check critical fields
    const criticalFields = [
        { path: 'company.legalName', value: COMPANY_CONFIG.company.legalName },
        { path: 'company.registrationNumber', value: COMPANY_CONFIG.company.registrationNumber },
        { path: 'company.vatNumber', value: COMPANY_CONFIG.company.vatNumber },
        { path: 'address.street', value: COMPANY_CONFIG.address.street },
        { path: 'address.city', value: COMPANY_CONFIG.address.city },
        { path: 'address.postcode', value: COMPANY_CONFIG.address.postcode },
        { path: 'address.country', value: COMPANY_CONFIG.address.country },
        { path: 'contact.phone', value: COMPANY_CONFIG.contact.phone },
        { path: 'representatives.directors', value: COMPANY_CONFIG.representatives.directors },
        { path: 'business.establishedYear', value: COMPANY_CONFIG.business.establishedYear },
        { path: 'sla.uptimeGuarantee', value: COMPANY_CONFIG.sla.uptimeGuarantee },
        { path: 'billing.moneyBackGuarantee', value: COMPANY_CONFIG.billing.moneyBackGuarantee },
        { path: 'disputeResolution.governingLaw', value: COMPANY_CONFIG.disputeResolution.governingLaw },
        { path: 'legal.lastReviewDate', value: COMPANY_CONFIG.legal.lastReviewDate },
        { path: 'legal.effectiveDate', value: COMPANY_CONFIG.legal.effectiveDate }
    ];
    
    criticalFields.forEach(field => {
        if (isPlaceholder(field.value)) {
            missingFields.push(field.path);
        }
    });
    
    return {
        isValid: missingFields.length === 0,
        missingFields: missingFields,
        message: missingFields.length === 0 
            ? 'All required fields are filled' 
            : `${missingFields.length} required field(s) still contain placeholders`
    };
}

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        COMPANY_CONFIG,
        getFormattedAddress,
        getSupervisoryAuthority,
        isPlaceholder,
        validateCompanyConfig
    };
}
