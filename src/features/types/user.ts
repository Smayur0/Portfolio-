export type User = {
  firstName: string;
  lastName: string;
  /** Handle/username used in links or mentions */
  userName: string;
  /** e.g. "male", "female", "non-binary" */
  gender: string;
  /** e.g. "he/him", "she/her", "they/them" */
  pronouns?: string;
  /** Profile photo served from /public, e.g. "/profile.jpg" */
  avatar: string;
  /** Résumé link: a Google Drive share link or a file in /public. Empty hides the button. */
  resumeUrl: string;
  bio: string;
  techStack: string[];
  /** GitHub username for profile links and data fetching */
  gitUser?: string;
  /** Short phrases rotated in UI (e.g., homepage flip effect) */
  flipSentences: string[];
  /** General location for display */
  address: string;
  /** base64 encoded (https://t.io.vn/base64-string-converter) */
  email: string;
  /** base64 encoded (https://t.io.vn/base64-string-converter) */
  phoneNumber?: string;
  /** Personal/homepage URL */
  website?: string;
  /** Primary/current role shown on profile */
  socials: {
    github: string;
    linkedin: string;
    twitter: string;
  };
  jobTitle?: string;
  /** Education entries, most recent first. Work history lives in experience-data.ts */
  education: {
    degree: string;
    institution: string;
    location?: string;
    /** e.g. "2018 – 2022" */
    years?: string;
  }[];
  /** Rich about section; supports Markdown */
  about: string;
  /** Audio URL for name pronunciation */
  namePronunciationUrl: string;
  /** SEO keywords list for metadata */
  keywords: string[];
  /** Time zone in IANA format (e.g., "Asia/Ho_Chi_Minh") */
  timeZone: string;
  /** Profile/site start date in YYYY-MM-DD */
  dateCreated: string;
};
