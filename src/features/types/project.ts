export type Project = {
  /** Project title */
  title: string;
  /** Project description */
  description: string;
  /** Project image URL */
  image: string;
  /** GitHub repository URL */
  githubUrl?: string;
  /** Deployed site URL */
  deployedUrl?: string;
  /** Array of technologies used */
  technologies: string[];
  /** true shows "Live" with the site link; false shows "Finished" */
  isDeployed: boolean;
  /** Still being built: shows "In progress" instead of Live/Finished */
  inProgress?: boolean;
};
