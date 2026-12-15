import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Turns a Google Drive share link (…/file/d/<id>/view or ?id=<id>) into a
 * direct-download link. Any other URL is returned unchanged.
 */
export const toDownloadUrl = (url: string): string => {
  if (!/^https:\/\/drive\.google\.com\//.test(url)) return url;
  const id =
    url.match(/\/file\/d\/([\w-]+)/)?.[1] ?? url.match(/[?&]id=([\w-]+)/)?.[1];
  return id ? `https://drive.google.com/uc?export=download&id=${id}` : url;
};

export const getTechIcon = (techName: string): string => {
  const techMap: Record<string, string> = {
    react: "/tech/REACT.png",
    nextjs: "/tech/Next.png",
    typescript: "/tech/TS.png",
    nodejs: "/tech/Node.png",
    "node.js": "/tech/Node.png",
    mysql: "/tech/MySQL.png",
    javascript: "/tech/JavaScript.png",
    aws: "/tech/AWS.png",
    daisyui: "/tech/daisyui.png",
    tailwindcss: "/tech/tailwind.png",
    socketio: "/tech/Socket.png",
    stripe: "/tech/stripe.png",
    vercel: "/tech/Vercel.png",
    mongodb: "/tech/MongoDB.png",
    html: "/tech/html.png",
    css: "/tech/css.png",
    "github actions": "/tech/github-actions.png",
    "next.js": "/tech/Next.png",
    "tailwind css": "/tech/tailwind.png",
    "shadcn/ui": "/tech/shadcn.png",
    shadcn: "/tech/shadcn.png",
    html5: "/tech/html.png",
    css3: "/tech/css.png",
    "socket.io": "/tech/Socket.png",
    sql: "/tech/SQL.png",
    python: "/tech/python.svg",
    "express.js": "/tech/expressjs.svg",
    express: "/tech/expressjs.svg",
    flask: "/tech/flask.svg",
    django: "/tech/django.svg",
    fastapi: "/tech/fastapi.svg",
    claude: "/tech/claude.svg",
    mcp: "/tech/mcp.svg",
    "agentic ai": "/tech/agentic-ai.svg",
    rag: "/tech/rag.svg",
    postgresql: "/tech/postgresql.svg",
    "sql server": "/tech/sql-server.svg",
    sqlite: "/tech/sqlite.svg",
    redis: "/tech/redis.svg",
    azure: "/tech/microsoft-azure.svg",
    "microsoft azure": "/tech/microsoft-azure.svg",
    "google cloud": "/tech/google-cloud.svg",
    render: "/tech/render.svg",
    docker: "/tech/docker.svg",
    kubernetes: "/tech/kubernetes.svg",
    jenkins: "/tech/jenkins.svg",
    linux: "/tech/linux.svg",
    apache: "/tech/apache.svg",
    nginx: "/tech/nginx.svg",
    "ci/cd": "/tech/ci-cd.svg",
    git: "/tech/git.svg",
    github: "/tech/github.svg",
    gitlab: "/tech/gitlab.svg",
    bitbucket: "/tech/bitbucket.svg",
    "rest apis": "/tech/rest-apis.svg",
    "rest api": "/tech/rest-apis.svg",
    postman: "/tech/postman.svg",
    openapi: "/tech/openapi.svg",
    graphql: "/tech/graphql.svg",
    json: "/tech/json.svg",
    xml: "/tech/xml.svg",
    swagger: "/tech/swagger.svg",
    mulesoft: "/tech/mulesoft.svg",
    "vs code": "/tech/vs-code.svg",
    "intellij idea": "/tech/intellij-idea.svg",
    "android studio": "/tech/android-studio.svg",
    npm: "/tech/npm.svg",
    yarn: "/tech/yarn.svg",
    pnpm: "/tech/pnpm.svg",
    husky: "/tech/husky.svg",
  };

  // Empty string = no icon available; callers render the name only.
  return techMap[techName] ?? "";
};
