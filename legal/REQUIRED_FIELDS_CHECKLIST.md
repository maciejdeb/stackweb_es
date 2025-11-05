# Required Fields Checklist

## Pre-Launch Configuration Checklist

Use this checklist to ensure all required fields in `assets/js/company-config.js` are filled before launching the website.

---

## ✅ Company Information

- [ ] **Legal Name**: `company.legalName`
  - Current: `[COMPANY LEGAL NAME - e.g., StackWeb Hosting Ltd.]`
  - Required: Official registered company name

- [ ] **Registration Number**: `company.registrationNumber`
  - Current: `[COMPANY REGISTRATION NUMBER - e.g., 12345678]`
  - Required: Companies House number (UK) or equivalent

- [ ] **VAT Number**: `company.vatNumber`
  - Current: `[VAT NUMBER - e.g., GB123456789]`
  - Required: VAT identification number

- [ ] **Trade Register Court**: `company.tradeRegister.court`
  - Current: `[REGISTER COURT - e.g., Amtsgericht München]`
  - Required for German Impressum (or state "Not applicable - UK company")

- [ ] **Trade Register Number**: `company.tradeRegister.number`
  - Current: `[REGISTER NUMBER - e.g., HRB 123456]`
  - Required for German Impressum (or use UK registration number)

---

## ✅ Address Information

- [ ] **Street Address**: `address.street`
  - Current: `[STREET ADDRESS - e.g., 123 High Street]`
  - Required: Registered office street address

- [ ] **City**: `address.city`
  - Current: `[CITY - e.g., London]`
  - Required: City name

- [ ] **Postcode**: `address.postcode`
  - Current: `[POSTCODE - e.g., SW1A 1AA]`
  - Required: Postal code

- [ ] **Country**: `address.country`
  - Current: `[COUNTRY - e.g., United Kingdom]`
  - Required: Country name

- [ ] **Formatted Address**: `address.formatted`
  - Current: `[FULL ADDRESS - e.g., 123 High Street, London, SW1A 1AA, United Kingdom]`
  - Required: Complete formatted address

---

## ✅ Contact Information

- [ ] **Phone Number**: `contact.phone`
  - Current: `[PHONE NUMBER - e.g., +44 20 1234 5678]`
  - Required: Working business phone number

- [ ] **Email Addresses** (verify these are set up and monitored):
  - [ ] `info@stackweb.co.uk` - General inquiries
  - [ ] `privacy@stackweb.co.uk` - Data protection (GDPR requirement)
  - [ ] `support@stackweb.co.uk` - Customer support
  - [ ] `abuse@stackweb.co.uk` - Abuse reports

---

## ✅ Legal Representatives

- [ ] **Directors**: `representatives.directors`
  - Current: `[MANAGING DIRECTORS - e.g., John Smith, Jane Doe]`
  - Required: Names of managing directors

- [ ] **Content Responsible**: `representatives.contentResponsible`
  - Current: `[NAME AND ADDRESS - e.g., John Smith, 123 High Street, London]`
  - Required for German Impressum

---

## ✅ Business Details

- [ ] **Established Year**: `business.establishedYear`
  - Current: `[YEAR - e.g., 2020]`
  - Required: Year company was founded

---

## ✅ Service Level Agreements

- [ ] **Uptime Guarantee**: `sla.uptimeGuarantee`
  - Current: `[UPTIME % - e.g., 99.9%]`
  - Required: Uptime percentage you guarantee

- [ ] **Support Response Time**: `sla.supportResponseTime`
  - Current: `[RESPONSE TIME - e.g., 24 hours]`
  - Required: Support response time commitment

- [ ] **Backup Frequency**: `sla.backupFrequency`
  - Current: `[BACKUP SCHEDULE - e.g., Daily automated backups]`
  - Required: Backup schedule description

---

## ✅ Billing Information

- [ ] **Money-Back Guarantee**: `billing.moneyBackGuarantee`
  - Current: `[DAYS - e.g., 30]`
  - Required: Number of days for money-back guarantee

- [ ] **Refund Processing Time**: `billing.refundProcessingTime`
  - Current: `[TIMEFRAME - e.g., 5-10 business days]`
  - Required: How long refunds take to process

- [ ] **Payment Methods**: `billing.paymentMethods`
  - Current: Includes `[OTHER METHODS]` placeholder
  - Action: Remove placeholder and add actual methods

---

## ✅ Data Retention Periods

- [ ] **Account Data**: `dataRetention.accountData`
  - Current: `[PERIOD - e.g., Duration of service + 7 years for tax purposes]`
  - Required: Account data retention period

- [ ] **Transaction Records**: `dataRetention.transactionRecords`
  - Current: `[PERIOD - e.g., 7 years (legal requirement)]`
  - Required: Transaction record retention (usually 7 years for tax)

- [ ] **Support Tickets**: `dataRetention.supportTickets`
  - Current: `[PERIOD - e.g., 3 years]`
  - Required: Support ticket retention period

- [ ] **Marketing Consent**: `dataRetention.marketingConsent`
  - Current: `[PERIOD - e.g., Until consent is withdrawn]`
  - Required: Marketing consent record retention

- [ ] **Server Logs**: `dataRetention.serverLogs`
  - Current: `[PERIOD - e.g., 90 days]`
  - Required: Server log retention period

- [ ] **Backup Data**: `dataRetention.backupData`
  - Current: `[PERIOD - e.g., 30 days]`
  - Required: Backup retention period

---

## ✅ Dispute Resolution

- [ ] **Governing Law**: `disputeResolution.governingLaw`
  - Current: `[JURISDICTION - e.g., England and Wales]`
  - Required: Which jurisdiction's laws apply

- [ ] **Jurisdiction**: `disputeResolution.jurisdiction`
  - Current: `[COURTS - e.g., Courts of England and Wales]`
  - Required: Which courts have jurisdiction

- [ ] **ADR Participation**: `disputeResolution.adr.willingToParticipate`
  - Current: `[YES/NO]`
  - Required: Willing to use alternative dispute resolution?

- [ ] **Arbitration Board**: `disputeResolution.adr.arbitrationBoard`
  - Current: `[NAME AND URL - or 'Not applicable']`
  - Required: Consumer arbitration board (if applicable)

---

## ✅ Legal Document Dates

- [ ] **Last Review Date**: `legal.lastReviewDate`
  - Current: `[DATE - e.g., 2025-01-19]`
  - Required: Date policies were last reviewed (format: YYYY-MM-DD)

- [ ] **Effective Date**: `legal.effectiveDate`
  - Current: `[DATE - e.g., 2025-02-01]`
  - Required: Date policies become effective (format: YYYY-MM-DD)

- [ ] **Next Review Date**: `legal.nextReviewDate`
  - Current: `[DATE - e.g., 2025-07-19]`
  - Required: Next scheduled review date (format: YYYY-MM-DD)

---

## ✅ Third-Party Services

- [ ] **Email Service Provider**: Update `thirdPartyServices[2]`
  - Current: `[EMAIL SERVICE PROVIDER]`
  - Action: Replace with actual provider (e.g., SendGrid, Mailgun)
  - Fill in: name, location, privacy policy URL

- [ ] **Analytics Provider**: Update `thirdPartyServices[3]`
  - Current: `[ANALYTICS PROVIDER - if used]`
  - Action: Replace with actual provider or remove if not used
  - Fill in: name, location, privacy policy URL

- [ ] **Additional Services**: Add any other third-party services
  - Examples: Live chat, CDN, monitoring tools

---

## ✅ Security Measures

- [ ] **Security Measures List**: `security.measures`
  - Current: Includes `[ADD OTHER SECURITY MEASURES]`
  - Action: Remove placeholder and add actual security measures

---

## 🔧 Optional but Recommended

- [ ] **Data Protection Officer**: `dataProtectionOfficer.*`
  - Current: All fields have placeholders
  - Action: Fill in if you have a DPO, or set to "N/A" if not applicable

---

## 📋 Validation Steps

After filling in all fields:

1. **Run Validation Function**
   ```javascript
   // In browser console on your website:
   const validation = validateCompanyConfig();
   console.log(validation);
   ```
   - Should return: `isValid: true`
   - If false, check `missingFields` array

2. **Test Email Addresses**
   - Send test emails to all configured addresses
   - Verify they are received and monitored

3. **Review Policy Pages**
   - Open each policy in all languages (EN, PL, DE, ES)
   - Verify company information displays correctly
   - Check for any remaining `[PLACEHOLDER]` text

4. **Test Cookie Consent**
   - Clear browser cookies
   - Visit website
   - Verify cookie banner appears and works correctly

---

## 📝 Notes

- **Format**: Replace entire placeholder including brackets `[...]`
- **Consistency**: Use same company name across all fields
- **Accuracy**: All information must be accurate and up-to-date
- **Legal Review**: Strongly recommended before launch

---

## 🚀 Ready to Launch?

All checkboxes above should be checked before going live!

**Final Validation Command:**
```javascript
validateCompanyConfig()
```

**Expected Result:**
```javascript
{
  isValid: true,
  missingFields: [],
  message: 'All required fields are filled'
}
```

---

**Document Version**: 1.0  
**Last Updated**: 2025-01-19  
**Related Files**: 
- Configuration: `assets/js/company-config.js`
- Full Guide: `legal/COMPANY_CONFIG_GUIDE.md`
