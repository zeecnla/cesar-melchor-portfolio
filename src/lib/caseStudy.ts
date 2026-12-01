/**
 * Anonymized case study. Do not name the client agency anywhere on the site,
 * and do not add screenshots or numbers.
 */
export const caseStudy = {
  title: 'Replacing paper onboarding at a large public education agency',
  problem:
    'New hires completed stacks of paper forms. HR staff then re-typed the data into a legacy HR system, which was slow and error-prone.',
  built: [
    'A secure onboarding portal with a guided checklist of required forms and built-in HR help requests.',
    'Completed documents flow automatically into a document management workflow for HR review.',
    'A staging layer holds and validates the data, then creates the official employee records in the existing HR system.',
  ],
  builtShort:
    'A secure onboarding portal with a guided forms checklist. Documents flow automatically to HR for review, and validated data creates employee records in the existing HR system.',
  result:
    'Every new hire was onboarded through the portal. Paper became a rare exception. The process was faster and more streamlined, with no manual wait for records to be created.',
  resultShort:
    'Every new hire was onboarded through the portal, paper became a rare exception, and records no longer waited on manual entry.',
  tech: ['ASP.NET Core', 'C#', 'SQL Server', 'DocuWare integration'],
};
