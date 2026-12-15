/** icon is optional — skills without one render as a plain text chip. */
export type TechItem = { name: string; icon?: string };
export type TechGroup = { title: string; items: TechItem[] };

export const techStack: TechGroup[] = [
  {
    title: "Languages",
    items: [
      { name: "JavaScript", icon: "/tech/JavaScript.png" },
      { name: "TypeScript", icon: "/tech/TS.png" },
      { name: "Python", icon: "/tech/python.svg" },
      { name: "SQL", icon: "/tech/SQL.png" },
    ],
  },
  {
    title: "Frontend",
    items: [
      { name: "HTML5", icon: "/tech/html.png" },
      { name: "CSS3", icon: "/tech/css.png" },
      { name: "React", icon: "/tech/REACT.png" },
      { name: "Next.js", icon: "/tech/Next.png" },
      { name: "Tailwind CSS", icon: "/tech/tailwind.png" },
      { name: "shadcn/ui", icon: "/tech/shadcn.png" },
      { name: "daisyUI", icon: "/tech/daisyui.png" },
    ],
  },
  {
    title: "Backend",
    items: [
      { name: "Node.js", icon: "/tech/Node.png" },
      { name: "Express.js", icon: "/tech/expressjs.svg" },
      { name: "Flask", icon: "/tech/flask.svg" },
      { name: "Django", icon: "/tech/django.svg" },
      { name: "FastAPI", icon: "/tech/fastapi.svg" },
      { name: "Socket.io", icon: "/tech/Socket.png" },
      { name: "Stripe", icon: "/tech/stripe.png" },
    ],
  },
  {
    title: "AI & LLMs",
    items: [
      { name: "Claude", icon: "/tech/claude.svg" },
      { name: "Agentic AI", icon: "/tech/agentic-ai.svg" },
      { name: "RAG", icon: "/tech/rag.svg" },
      { name: "MCP", icon: "/tech/mcp.svg" },
    ],
  },
  {
    title: "Databases",
    items: [
      { name: "MySQL", icon: "/tech/MySQL.png" },
      { name: "PostgreSQL", icon: "/tech/postgresql.svg" },
      { name: "MongoDB", icon: "/tech/MongoDB.png" },
      { name: "SQL Server", icon: "/tech/sql-server.svg" },
      { name: "SQLite", icon: "/tech/sqlite.svg" },
      { name: "Redis", icon: "/tech/redis.svg" },
    ],
  },
  {
    title: "Cloud & Platforms",
    items: [
      { name: "AWS", icon: "/tech/AWS.png" },
      { name: "Microsoft Azure", icon: "/tech/microsoft-azure.svg" },
      { name: "Google Cloud", icon: "/tech/google-cloud.svg" },
      { name: "Vercel", icon: "/tech/Vercel.png" },
      { name: "Render", icon: "/tech/render.svg" },
    ],
  },
  {
    title: "DevOps & Infrastructure",
    items: [
      { name: "Docker", icon: "/tech/docker.svg" },
      { name: "Kubernetes", icon: "/tech/kubernetes.svg" },
      { name: "Jenkins", icon: "/tech/jenkins.svg" },
      { name: "Linux", icon: "/tech/linux.svg" },
      { name: "Apache", icon: "/tech/apache.svg" },
      { name: "Nginx", icon: "/tech/nginx.svg" },
      { name: "GitHub Actions", icon: "/tech/github-actions.png" },
      { name: "CI/CD", icon: "/tech/ci-cd.svg" },
    ],
  },
  {
    title: "Version Control",
    items: [
      { name: "Git", icon: "/tech/git.svg" },
      { name: "GitHub", icon: "/tech/github.svg" },
      { name: "GitLab", icon: "/tech/gitlab.svg" },
      { name: "Bitbucket", icon: "/tech/bitbucket.svg" },
    ],
  },
  {
    title: "APIs & Integration",
    items: [
      { name: "REST APIs", icon: "/tech/rest-apis.svg" },
      { name: "Postman", icon: "/tech/postman.svg" },
      { name: "OpenAPI", icon: "/tech/openapi.svg" },
      { name: "GraphQL", icon: "/tech/graphql.svg" },
      { name: "JSON", icon: "/tech/json.svg" },
      { name: "XML", icon: "/tech/xml.svg" },
      { name: "Swagger", icon: "/tech/swagger.svg" },
      { name: "MuleSoft", icon: "/tech/mulesoft.svg" },
    ],
  },
  {
    title: "Development Tools",
    items: [
      { name: "VS Code", icon: "/tech/vs-code.svg" },
      { name: "IntelliJ IDEA", icon: "/tech/intellij-idea.svg" },
      { name: "Android Studio", icon: "/tech/android-studio.svg" },
      { name: "npm", icon: "/tech/npm.svg" },
      { name: "Yarn", icon: "/tech/yarn.svg" },
      { name: "pnpm", icon: "/tech/pnpm.svg" },
      { name: "Husky", icon: "/tech/husky.svg" },
    ],
  },
];
