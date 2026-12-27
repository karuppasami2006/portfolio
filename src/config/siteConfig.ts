/**
 * Central configuration for external links, availability, and contact form integration.
 * Update placeholder values before deploying to production.
 */
export const siteConfig = {
  brandName: 'Karuppasami_S',
  roleTitle: 'Web Developer',
  tagline: 'I turn ideas into digital experiences.',
  isAvailableForFreelance: true,

  links: {
    email: 'karuppasamisaravanan2006@gmail.com',
    isEmailPlaceholder: false,

    fiverr: 'https://www.fiverr.com/s/p3lEPbp',
    isFiverrPlaceholder: false,

    // Verified GitHub profile
    github: 'https://github.com/karuppasami2006',

    linkedin: 'https://www.linkedin.com/in/karuppasami-s-999b5643b',
    isLinkedInPlaceholder: false,
  },

  /**
   * Optional: Set a Formspree, Web3Forms, or custom API endpoint URL to enable
   * live contact form submissions (e.g., 'https://formspree.io/f/your-form-id').
   * Leave empty to display setup instructions and a direct email fallback.
   */
  contactFormEndpoint: '',
} as const;
