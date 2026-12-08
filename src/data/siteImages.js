const withBase = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;

export const siteImages = {
  logo: withBase("/images/icon-removebg-preview.png"),
  logoWhite: withBase("/images/logo-white.png"),
  favicon: withBase("/images/favicon.png"),
  heroBackground: withBase("/images/hero-mentorship-circle.jpg"),
  heroGrowth: withBase("/images/hero-wealth-growth.png"),
  brandGrowth: withBase("/images/brand-growth-scene.png"),
  whyExists: withBase("/images/why-exists-steps.png"),
  frameworkScene: withBase("/images/image.png"),
  heroFamily: withBase("/images/hero-family-freedom.jpg"),
  heroMentorship: withBase("/images/hero-mentorship-circle.jpg"),
  sectionMentorship: withBase("/images/section-guided-mentorship.jpg"),
  sectionHolistic: withBase("/images/section-holistic-clarity.jpg"),
  sectionBusiness: withBase("/images/section-business-growth.jpg"),
  sectionCommunity: withBase("/images/connected-learning-ecosystem.png"),
  sectionFramework: withBase("/images/section-framework.jpg"),
  themeHolistic: withBase("/images/theme-holistic-living.jpg"),
  themeBusiness: withBase("/images/theme-business-startup.jpg"),
  mentors: {
    sampath: withBase("/images/sampath-kumar.jpg"),
    ram: withBase("/images/ram-prasad.jpg"),
  },
  testimonials: {
    sadhi: withBase("/images/sadhi-thumbnail.jpg"),
    rajitha: withBase("/images/rajitha-thumbnail.png"),
    meditation: withBase("/images/Meditation.png"),
  },
  courses: {
    holisticLiving: withBase("/images/theme-holistic-living.jpg"),
    businessStartupSchool: withBase("/images/theme-business-startup.jpg"),
    emotionalCleansing: withBase("/images/courses/emotional-cleansing-premium.jpg"),
    businessAbundance: withBase("/images/courses/business-abundance-premium.jpg"),
    selfDiscovery: withBase("/images/courses/self-discovery-premium.jpg"),
    aiTools: withBase("/images/courses/ai-tools-premium.jpg"),
    person: withBase("/images/courses/person.png"),
  },
};
