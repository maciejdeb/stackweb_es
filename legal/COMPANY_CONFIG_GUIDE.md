# Company Configuration Guide

## Overview

This guide explains how to fill in the company information configuration file (`assets/js/company-config.js`) before launching the StackWeb website. All placeholder values must be replaced with actual company information to ensure legal compliance.

## Critical: Pre-Launch Checklist

Before going live, you **MUST** complete all fields marked with `[PLACEHOLDER]` in the configuration file. Failure to do so may result in:
- Non-compliance with GDPR and other regulations
- Invalid legal documents
- Missing required information on the German Impressum
- Inability to properly handle data protection requests

## Required Fields by Priority

### 🔴 CRITICAL - Must be filled before launch

These fields are legally required and must be accurate:

#### 1. Company Legal Information
- **`company.legalName`**: The official registered name of your company
  - Example: "StackWeb Hosting Limited"
  - Where to find: Companies House registration documents
  
- **`company.registrationNumber`**: Company registration number
  - Example: "12345678" (UK Companies House number)
  - Where to find: Companies House certificate of incorporation
  
- **`company.vatNumber`**: VAT/Tax identification number
  - Example: "GB123456789"
  - Where to find: HMRC VAT registration certificate
  
- **`company.tradeRegister.court`**: Trade register court (required for German Impressum)
  - Example: "Amtsgericht München" (if registered in Germany)
  - Note: If not registered in Germany, you may use "Not applicable - UK registered company"
  
- **`company.tradeRegister.number`**: Trade register number
  - Example: "HRB 123456" (if registered in Germany)
  - Note: If not registered in Germany, use your UK registration number

#### 2. Registered Office Address
- **`address.street`**: Street address of registered office
  - Example: "123 High Street"
  
- **`address.city`**: City
  - Example: "London"
  
- **`address.postcode`**: Postal code
  - Example: "SW1A 1AA"
  
- **`address.country`**: Country
  - Example: "United Kingdom"
  
- **`address.formatted`**: Full formatted address
  - Example: "123 High Street, London, SW1A 1AA, United Kingdom"

#### 3. Contact Information
- **`contact.phone`**: Business phone number
  - Example: "+44 20 1234 5678"
  - Must be a working number for customer support
  
- **Email addresses are pre-filled** but verify they exist:
  - `info@stackweb.co.uk` - General inquiries
  - `privacy@stackweb.co.uk` - Data protection requests (GDPR requirement)
  - `support@stackweb.co.uk` - Customer support
  - `abuse@stackweb.co.uk` - Abuse reports

#### 4. Legal Representatives
- **`representatives.directors`**: Names of managing directors
  - Example: "John Smith, Jane Doe"
  - Where to find: Companies House records
  
- **`representatives.contentResponsible`**: Person responsible for website content
  - Example: "John Smith, 123 High Street, London, SW1A 1AA"
  - Required for German Impressum

#### 5. Business Details
- **`business.establishedYear`**: Year company was founded
  - Example: "2020"

#### 6. Service Level Agreements
- **`sla.uptimeGuarantee`**: Uptime guarantee percentage
  - Example: "99.9%"
  - Must match what you advertise to customers
  
- **`sla.supportResponseTime`**: Support response time commitment
  - Example: "24 hours" or "Within 1 business day"
  
- **`sla.backupFrequency`**: How often you backup customer data
  - Example: "Daily automated backups with 30-day retention"

#### 7. Billing and Refunds
- **`billing.moneyBackGuarantee`**: Money-back guarantee period in days
  - Example: "30"
  - Common values: 14, 30, 60, or 90 days
  
- **`billing.refundProcessingTime`**: How long refunds take to process
  - Example: "5-10 business days"
  
- **`billing.paymentMethods`**: Update the list with actual payment methods
  - Remove `[OTHER METHODS]` and add any additional methods you accept

#### 8. Data Retention Periods
Fill in all data retention periods according to your data protection policy:

- **`dataRetention.accountData`**: How long you keep customer account data
  - Example: "Duration of service + 7 years for tax purposes"
  
- **`dataRetention.transactionRecords`**: Transaction record retention
  - Example: "7 years" (UK legal requirement for tax records)
  
- **`dataRetention.supportTickets`**: Support ticket retention
  - Example: "3 years"
  
- **`dataRetention.marketingConsent`**: Marketing consent records
  - Example: "Until consent is withdrawn + 1 year for proof of consent"
  
- **`dataRetention.serverLogs`**: Server log retention
  - Example: "90 days"
  
- **`dataRetention.backupData`**: Backup retention period
  - Example: "30 days"

#### 9. Dispute Resolution
- **`disputeResolution.governingLaw`**: Which country's laws govern your terms
  - Example: "England and Wales" or "Scotland"
  
- **`disputeResolution.jurisdiction`**: Which courts have jurisdiction
  - Example: "Courts of England and Wales"
  
- **`disputeResolution.adr.willingToParticipate`**: Willing to use alternative dispute resolution?
  - Example: "Yes" or "No"
  
- **`disputeResolution.adr.arbitrationBoard`**: Consumer arbitration board (if applicable)
  - Example: "Centre for Effective Dispute Resolution (CEDR)" or "Not applicable"

#### 10. Legal Document Dates
- **`legal.lastReviewDate`**: Date you last reviewed the policies
  - Format: "YYYY-MM-DD" (e.g., "2025-01-19")
  
- **`legal.effectiveDate`**: Date policies become effective
  - Format: "YYYY-MM-DD" (e.g., "2025-02-01")
  - Should be the launch date or shortly after
  
- **`legal.nextReviewDate`**: When you plan to review policies next
  - Format: "YYYY-MM-DD" (e.g., "2025-07-19")
  - Recommended: 6 months after launch, then annually

### 🟡 IMPORTANT - Should be filled before launch

#### Data Protection Officer (if applicable)
- **`dataProtectionOfficer.name`**: Name of DPO
  - Use "N/A" if you don't have a DPO (not required for small companies)
  - Required if you process large amounts of personal data
  
- **`dataProtectionOfficer.email`**: DPO contact email
  - Can use `privacy@stackweb.co.uk` if no dedicated DPO
  
- **`dataProtectionOfficer.address`**: DPO address
  - Can use company address if no dedicated DPO

#### Third-Party Services
Update the `thirdPartyServices` array with actual services you use:

1. **Email Service Provider**: Replace `[EMAIL SERVICE PROVIDER]` with actual provider
   - Examples: SendGrid, Mailgun, Amazon SES, Postmark
   - Fill in: name, location, privacy policy URL
   
2. **Analytics Provider**: If you use analytics (requires user consent)
   - Examples: Google Analytics, Matomo, Plausible
   - Fill in: name, location, privacy policy URL
   
3. **Add any other third-party services** that process customer data:
   - Live chat providers (Intercom, Zendesk Chat, etc.)
   - CDN providers (Cloudflare, etc.)
   - Backup services
   - Monitoring tools

#### Security Measures
Review and update the `security.measures` array:
- Remove `[ADD OTHER SECURITY MEASURES]`
- Add any additional security measures you implement
- Be specific but don't reveal sensitive security details

### 🟢 OPTIONAL - Can be updated after launch

#### Business Description
- **`business.description`**: Update if needed to better describe your services
- **`business.activities`**: Add or remove services as applicable

#### Billing Cycles
- **`billing.billingCycles`**: Remove any billing cycles you don't offer

## How to Fill In the Configuration

### Step 1: Open the Configuration File
Navigate to: `stackweb/assets/js/company-config.js`

### Step 2: Search for Placeholders
Look for any text in square brackets: `[PLACEHOLDER TEXT]`

### Step 3: Replace with Actual Information
Replace the entire placeholder (including brackets) with your actual information:

**Before:**
```javascript
legalName: "[COMPANY LEGAL NAME - e.g., StackWeb Hosting Ltd.]",
```

**After:**
```javascript
legalName: "StackWeb Hosting Limited",
```

### Step 4: Validate Your Configuration
After filling in all fields, you can validate the configuration by running the validation function in your browser console:

```javascript
const validation = validateCompanyConfig();
console.log(validation);
```

This will show you any remaining placeholder fields that need to be filled.

## Where to Find Required Information

### UK Companies
- **Companies House**: https://find-and-update.company-information.service.gov.uk/
  - Company name, registration number, directors, registered address
  
- **HMRC**: https://www.gov.uk/government/organisations/hm-revenue-customs
  - VAT number

### German Companies (if applicable)
- **Handelsregister**: https://www.handelsregister.de/
  - Trade register information

### Legal Requirements by Country

#### United Kingdom
- Company registration number (required)
- VAT number (if VAT registered)
- Registered office address (required)
- Directors' names (public information)

#### Germany (Impressum Requirements)
- Legal name and form (e.g., GmbH, AG)
- Registered office address
- Managing directors
- Trade register details
- VAT identification number
- Contact details (email, phone)

#### Poland
- Company registration number (KRS)
- VAT number (NIP)
- Registered office address

#### Spain
- Company registration number (CIF/NIF)
- VAT number
- Registered office address

## Common Mistakes to Avoid

1. **Don't leave any `[PLACEHOLDER]` text** - All must be replaced
2. **Don't use fake information** - Legal documents must be accurate
3. **Don't forget email addresses** - Ensure all email addresses are set up and monitored
4. **Don't skip data retention periods** - These are GDPR requirements
5. **Don't use inconsistent information** - Company name must match across all fields
6. **Don't forget to update dates** - Set realistic effective dates

## Testing Before Launch

### 1. Run Validation Function
```javascript
validateCompanyConfig();
```

### 2. Check Email Addresses
Send test emails to all configured addresses to ensure they work:
- info@stackweb.co.uk
- privacy@stackweb.co.uk
- support@stackweb.co.uk
- abuse@stackweb.co.uk

### 3. Review Generated Policies
After filling in the configuration:
1. Open each policy page in all languages
2. Verify company information appears correctly
3. Check for any remaining placeholders
4. Verify all links work

### 4. Test Cookie Consent
1. Clear browser cookies
2. Visit the website
3. Verify cookie consent banner appears
4. Test Accept All, Reject All, and Customize options

## After Launch Maintenance

### Regular Reviews
- **Quarterly**: Review for accuracy
- **Annually**: Full legal review (recommended to use legal professional)
- **When changes occur**: Update immediately if business practices change

### When to Update
Update the configuration when:
- Company details change (address, directors, etc.)
- Services change (new third-party providers)
- Data retention policies change
- Legal requirements change
- Business practices change

### Version Control
- Update `legal.version` when making changes
- Update `legal.lastReviewDate` when reviewing
- Keep old versions for reference

## Getting Help

### Legal Review
It's **strongly recommended** to have a legal professional review:
- All completed policy documents
- Company configuration accuracy
- Compliance with local regulations

### Technical Support
If you need help with the configuration file:
1. Check this guide first
2. Review the comments in `company-config.js`
3. Consult with your development team

## Compliance Checklist

Before launch, verify:

- [ ] All `[PLACEHOLDER]` text replaced with actual information
- [ ] Company registration details are accurate
- [ ] All email addresses are set up and monitored
- [ ] Phone number is working and answered during business hours
- [ ] Data retention periods comply with legal requirements
- [ ] Third-party services list is complete and accurate
- [ ] Security measures list is accurate
- [ ] Dispute resolution information is correct
- [ ] All dates are set correctly
- [ ] Validation function returns `isValid: true`
- [ ] All policy pages display correctly in all languages
- [ ] Cookie consent banner works properly
- [ ] Legal review completed (recommended)

## Quick Reference: Minimum Required Fields

At minimum, you **MUST** fill in these fields before launch:

1. `company.legalName`
2. `company.registrationNumber`
3. `company.vatNumber`
4. `address.street`
5. `address.city`
6. `address.postcode`
7. `address.country`
8. `contact.phone`
9. `representatives.directors`
10. `business.establishedYear`
11. `sla.uptimeGuarantee`
12. `billing.moneyBackGuarantee`
13. All `dataRetention` periods
14. `disputeResolution.governingLaw`
15. `legal.lastReviewDate`
16. `legal.effectiveDate`

## Support

For questions about this configuration:
- Technical issues: Contact your development team
- Legal questions: Consult with a legal professional
- Compliance questions: Contact a data protection specialist

---

**Last Updated**: 2025-01-19  
**Version**: 1.0
