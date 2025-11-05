# Legal Policy Pages

This directory contains all legal policy documents for StackWeb in multiple languages.

## Directory Structure

```
legal/
├── en/          # English policy pages
├── pl/          # Polish policy pages (Polski)
├── de/          # German policy pages (Deutsch)
├── es/          # Spanish policy pages (Español)
└── _template.html  # Base template for creating new policy pages
```

## Policy Pages Required

### English (en/)
- privacy-policy.html
- terms-of-service.html
- cookie-policy.html
- acceptable-use-policy.html
- refund-policy.html

### Polish (pl/)
- polityka-prywatnosci.html
- regulamin.html
- polityka-cookies.html
- polityka-akceptowalnego-uzytkowania.html
- polityka-zwrotow.html

### German (de/)
- datenschutzerklaerung.html
- nutzungsbedingungen.html
- cookie-richtlinie.html
- nutzungsrichtlinie.html
- widerrufsbelehrung.html
- impressum.html (REQUIRED by German law)

### Spanish (es/)
- politica-privacidad.html
- terminos-servicio.html
- politica-cookies.html
- politica-uso-aceptable.html
- politica-reembolso.html

## Using the Template

1. Copy `_template.html` to the appropriate language directory
2. Rename it according to the policy type
3. Replace placeholders:
   - `[POLICY_NAME]` - Short policy name for meta tags
   - `[POLICY_TITLE]` - Full policy title
   - `[DATE]` - Last updated date (format: January 19, 2025)
4. Fill in the policy content sections
5. Update the table of contents
6. Verify all links work correctly

## Styling

Policy pages use:
- Main site styles: `../../assets/css/style.css`
- Policy-specific styles: `../../assets/css/legal-policies.css`

## Important Notes

- All policy pages must be reviewed by legal counsel before publication
- Company information placeholders must be filled in before launch
- Policies must be updated when business practices change
- Keep track of version numbers and effective dates
- Ensure translations maintain legal accuracy across languages

## Compliance Requirements

### GDPR (EU/UK)
- Privacy Policy: MANDATORY
- Cookie Policy: MANDATORY
- Cookie Consent Banner: MANDATORY
- Terms of Service: MANDATORY

### German Law (TMG)
- Impressum: MANDATORY for German version

### Best Practices
- Acceptable Use Policy: HIGHLY RECOMMENDED
- Refund Policy: RECOMMENDED
- Regular legal review: RECOMMENDED

## Contact Information

For questions about legal policies:
- General: info@stackweb.co.uk
- Data Protection: privacy@stackweb.co.uk

## Last Updated

Structure created: January 19, 2025
