import 'dotenv/config';

import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

import { NodeType, PrismaClient, ResourceType, RoleCategory } from '../generated/prisma/client';

type SkillSeed = {
  description: string;
  estimatedHours: number;
  name: string;
  resourceTitle: string;
  resourceType: ResourceType;
  resourceUrl: string;
};

type TemplateSeed = {
  category: RoleCategory;
  description: string;
  groupName: string;
  skills: SkillSeed[];
  title: string;
};

const docs = (
  name: string,
  description: string,
  estimatedHours: number,
  resourceTitle: string,
  resourceUrl: string,
): SkillSeed => ({
  description,
  estimatedHours,
  name,
  resourceTitle,
  resourceType: ResourceType.DOCS,
  resourceUrl,
});

const templates: TemplateSeed[] = [
  {
    category: RoleCategory.WEB_DEVELOPMENT,
    description:
      'Build the core backend skills needed to design APIs, persist data, secure services, and ship production-ready applications.',
    groupName: 'Backend Foundations',
    skills: [
      docs(
        'How does the internet work?',
        'Understand clients, servers, DNS, TCP/IP, and the request lifecycle.',
        6,
        'How the Internet works',
        'https://developer.mozilla.org/en-US/docs/Learn/Common_questions/Web_mechanics/How_does_the_Internet_work',
      ),
      docs(
        'Git',
        'Use branches, commits, pull requests, and collaborative source control workflows.',
        8,
        'Pro Git',
        'https://git-scm.com/book/en/v2',
      ),
      docs(
        'PostgreSQL',
        'Model relational data and write reliable SQL queries, indexes, and transactions.',
        16,
        'PostgreSQL Documentation',
        'https://www.postgresql.org/docs/',
      ),
      docs(
        'REST API Design',
        'Design predictable HTTP APIs with clear resources, validation, and status codes.',
        10,
        'HTTP Overview',
        'https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview',
      ),
      docs(
        'Backend Authentication',
        'Implement sessions, tokens, authorization, password security, and account flows.',
        12,
        'OWASP Authentication Cheat Sheet',
        'https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html',
      ),
      docs(
        'Docker',
        'Package applications and dependencies into repeatable development and deployment environments.',
        10,
        'Docker Get Started',
        'https://docs.docker.com/get-started/',
      ),
      docs(
        'Build a Backend API',
        'Combine routing, persistence, validation, tests, documentation, and deployment.',
        12,
        'Node.js Learn',
        'https://nodejs.org/en/learn',
      ),
    ],
    title: 'Backend Developer Foundations',
  },
  {
    category: RoleCategory.WEB_DEVELOPMENT,
    description:
      'Learn the browser platform and modern frontend practices to build accessible, responsive, and maintainable web interfaces.',
    groupName: 'Frontend Essentials',
    skills: [
      docs(
        'Semantic HTML',
        'Structure web content with meaningful, accessible HTML elements.',
        8,
        'MDN HTML',
        'https://developer.mozilla.org/en-US/docs/Web/HTML',
      ),
      docs(
        'Modern CSS',
        'Build responsive layouts with the cascade, Flexbox, Grid, and custom properties.',
        14,
        'MDN CSS',
        'https://developer.mozilla.org/en-US/docs/Web/CSS',
      ),
      docs(
        'JavaScript Fundamentals',
        'Use modern JavaScript syntax, the DOM, modules, promises, and async workflows.',
        18,
        'JavaScript Guide',
        'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
      ),
      docs(
        'TypeScript',
        'Add static typing, interfaces, generics, and safer refactoring to JavaScript projects.',
        12,
        'TypeScript Handbook',
        'https://www.typescriptlang.org/docs/handbook/intro.html',
      ),
      docs(
        'React',
        'Compose interfaces from reusable components and manage state and side effects.',
        18,
        'React Learn',
        'https://react.dev/learn',
      ),
      docs(
        'Web Accessibility',
        'Build keyboard-friendly, screen-reader-friendly experiences with strong semantics.',
        8,
        'Web Accessibility',
        'https://developer.mozilla.org/en-US/docs/Web/Accessibility',
      ),
      docs(
        'Frontend Testing',
        'Test components, user interactions, and critical browser workflows.',
        10,
        'Testing Library Docs',
        'https://testing-library.com/docs/',
      ),
    ],
    title: 'Frontend Developer Essentials',
  },
  {
    category: RoleCategory.MOBILE_DEVELOPMENT,
    description:
      'Follow a practical Android path from Kotlin basics through Compose, app architecture, persistence, networking, and testing.',
    groupName: 'Android App Development',
    skills: [
      docs(
        'Kotlin Fundamentals',
        'Learn Kotlin syntax, null safety, collections, functions, and coroutines.',
        16,
        'Kotlin Documentation',
        'https://kotlinlang.org/docs/home.html',
      ),
      docs(
        'Android Fundamentals',
        'Understand app components, lifecycle, resources, configuration, and platform behavior.',
        12,
        'Android Basics',
        'https://developer.android.com/courses/android-basics-compose/course',
      ),
      docs(
        'Jetpack Compose',
        'Build declarative Android UI with layouts, state, theming, and reusable composables.',
        20,
        'Jetpack Compose',
        'https://developer.android.com/develop/ui/compose/documentation',
      ),
      docs(
        'Android App Architecture',
        'Organize UI, domain, and data layers with lifecycle-aware state handling.',
        14,
        'Guide to App Architecture',
        'https://developer.android.com/topic/architecture',
      ),
      docs(
        'Android Networking',
        'Call HTTP APIs safely with coroutines, serialization, and robust error handling.',
        10,
        'Connect to the Network',
        'https://developer.android.com/develop/connectivity/network-ops/connecting',
      ),
      docs(
        'Android Data Storage',
        'Persist structured and key-value data using Room and DataStore.',
        10,
        'Data and Files',
        'https://developer.android.com/training/data-storage',
      ),
      docs(
        'Android Testing',
        'Write local, integration, and Compose UI tests for important behavior.',
        12,
        'Test Apps on Android',
        'https://developer.android.com/training/testing',
      ),
    ],
    title: 'Android Mobile Developer',
  },
  {
    category: RoleCategory.DEVOPS,
    description:
      'Build a practical DevOps foundation spanning Linux, containers, delivery pipelines, orchestration, cloud, and observability.',
    groupName: 'DevOps Foundations',
    skills: [
      docs(
        'Linux Fundamentals',
        'Navigate Linux systems, manage processes, permissions, packages, and shell workflows.',
        14,
        'Linux Command Line',
        'https://ubuntu.com/tutorials/command-line-for-beginners',
      ),
      docs(
        'Computer Networking',
        'Understand addressing, ports, DNS, routing, TLS, proxies, and load balancing.',
        12,
        'Networking Basics',
        'https://www.cloudflare.com/learning/network-layer/what-is-a-computer-network/',
      ),
      docs(
        'Docker',
        'Build, run, and troubleshoot containerized applications and development environments.',
        12,
        'Docker Get Started',
        'https://docs.docker.com/get-started/',
      ),
      docs(
        'CI/CD Pipelines',
        'Automate tests, builds, releases, environment promotion, and rollback strategies.',
        12,
        'GitHub Actions',
        'https://docs.github.com/en/actions',
      ),
      docs(
        'Kubernetes',
        'Deploy and operate container workloads with pods, services, deployments, and configuration.',
        18,
        'Kubernetes Basics',
        'https://kubernetes.io/docs/tutorials/kubernetes-basics/',
      ),
      docs(
        'Cloud Fundamentals',
        'Understand compute, storage, managed databases, networking, IAM, and cost controls.',
        14,
        'AWS Cloud Essentials',
        'https://docs.aws.amazon.com/whitepapers/latest/aws-overview/introduction.html',
      ),
      docs(
        'Observability',
        'Use logs, metrics, traces, alerts, and service objectives to operate systems reliably.',
        10,
        'OpenTelemetry Docs',
        'https://opentelemetry.io/docs/',
      ),
    ],
    title: 'DevOps Engineer Foundations',
  },
  {
    category: RoleCategory.DATA_ANALYSIS,
    description:
      'Develop the analytical workflow needed to clean data, answer business questions, visualize findings, and communicate decisions.',
    groupName: 'Data Analysis Foundations',
    skills: [
      docs(
        'Spreadsheet Analysis',
        'Use formulas, pivots, lookups, filtering, and structured tables for fast analysis.',
        10,
        'Google Sheets Training',
        'https://support.google.com/a/users/answer/9282959',
      ),
      docs(
        'SQL for Data Analysis',
        'Query, join, aggregate, and transform relational data for analytical questions.',
        16,
        'PostgreSQL Tutorial',
        'https://www.postgresql.org/docs/current/tutorial.html',
      ),
      docs(
        'Statistics Fundamentals',
        'Apply descriptive statistics, distributions, sampling, confidence, and hypothesis tests.',
        14,
        'OpenIntro Statistics',
        'https://www.openintro.org/book/os/',
      ),
      docs(
        'Python for Data Analysis',
        'Use Python, notebooks, pandas, and NumPy for repeatable analysis.',
        18,
        'pandas Getting Started',
        'https://pandas.pydata.org/docs/getting_started/index.html',
      ),
      docs(
        'Data Cleaning',
        'Detect missing, inconsistent, duplicated, and invalid data before analysis.',
        10,
        'pandas User Guide',
        'https://pandas.pydata.org/docs/user_guide/index.html',
      ),
      docs(
        'Data Visualization',
        'Choose clear chart forms and build trustworthy dashboards and visual narratives.',
        12,
        'Data Visualization Catalogue',
        'https://datavizcatalogue.com/',
      ),
      docs(
        'Analytical Communication',
        'Turn findings into concise recommendations, assumptions, and decision-ready stories.',
        8,
        'Data Storytelling',
        'https://www.tableau.com/learn/articles/data-storytelling',
      ),
    ],
    title: 'Data Analyst Starter',
  },
  {
    category: RoleCategory.AI_AND_MACHINE_LEARNING,
    description:
      'Progress from mathematical and Python foundations to machine learning, deep learning, evaluation, deployment, and responsible AI.',
    groupName: 'AI and Machine Learning',
    skills: [
      docs(
        'Python for Machine Learning',
        'Use Python, NumPy, pandas, notebooks, and reproducible environments for ML work.',
        16,
        'Python Tutorial',
        'https://docs.python.org/3/tutorial/',
      ),
      docs(
        'Linear Algebra for ML',
        'Understand vectors, matrices, transformations, eigen concepts, and optimization intuition.',
        14,
        'Linear Algebra',
        'https://www.khanacademy.org/math/linear-algebra',
      ),
      docs(
        'Probability and Statistics for ML',
        'Reason about uncertainty, distributions, estimators, and model evaluation.',
        14,
        'Probability and Statistics',
        'https://www.khanacademy.org/math/statistics-probability',
      ),
      docs(
        'Machine Learning Fundamentals',
        'Train and evaluate supervised and unsupervised models without data leakage.',
        20,
        'scikit-learn User Guide',
        'https://scikit-learn.org/stable/user_guide.html',
      ),
      docs(
        'Deep Learning Fundamentals',
        'Build neural networks and understand training, regularization, and representation learning.',
        20,
        'PyTorch Tutorials',
        'https://pytorch.org/tutorials/',
      ),
      docs(
        'MLOps Fundamentals',
        'Version data and models, automate training, monitor drift, and deploy inference services.',
        14,
        'MLflow Documentation',
        'https://mlflow.org/docs/latest/',
      ),
      docs(
        'Responsible AI',
        'Evaluate fairness, privacy, transparency, safety, and human impact throughout the ML lifecycle.',
        8,
        'Responsible AI Resources',
        'https://ai.google/responsibility/responsible-ai-practices/',
      ),
    ],
    title: 'AI and Machine Learning Foundations',
  },
  {
    category: RoleCategory.CYBER_SECURITY,
    description:
      'Learn defensive security fundamentals across systems, networks, web applications, identity, cryptography, and incident response.',
    groupName: 'Cyber Security Foundations',
    skills: [
      docs(
        'Security Fundamentals',
        'Understand threats, vulnerabilities, risk, controls, defense in depth, and security mindset.',
        10,
        'NIST Cybersecurity Framework',
        'https://www.nist.gov/cyberframework',
      ),
      docs(
        'Linux Security',
        'Harden users, permissions, services, packages, logs, and remote access on Linux.',
        12,
        'Ubuntu Security',
        'https://ubuntu.com/security',
      ),
      docs(
        'Network Security',
        'Analyze network boundaries, segmentation, firewalls, TLS, VPNs, and common attacks.',
        14,
        'OWASP Network Segmentation',
        'https://cheatsheetseries.owasp.org/cheatsheets/Network_Segmentation_Cheat_Sheet.html',
      ),
      docs(
        'Web Application Security',
        'Recognize and mitigate common web vulnerabilities and insecure application patterns.',
        16,
        'OWASP Top 10',
        'https://owasp.org/www-project-top-ten/',
      ),
      docs(
        'Identity and Access Management',
        'Design authentication, authorization, least privilege, MFA, and account lifecycle controls.',
        12,
        'NIST Digital Identity Guidelines',
        'https://pages.nist.gov/800-63-3/',
      ),
      docs(
        'Cryptography Basics',
        'Understand hashing, encryption, signatures, key management, and safe protocol usage.',
        12,
        'Cryptographic Standards and Guidelines',
        'https://csrc.nist.gov/projects/cryptographic-standards-and-guidelines',
      ),
      docs(
        'Incident Response',
        'Prepare, detect, contain, eradicate, recover, and learn from security incidents.',
        12,
        'NIST Incident Response',
        'https://csrc.nist.gov/pubs/sp/800/61/r2/final',
      ),
    ],
    title: 'Cyber Security Foundations',
  },
  {
    category: RoleCategory.DESIGN,
    description:
      'Build a user-centered product design practice from research and information architecture through prototyping, systems, and usability testing.',
    groupName: 'UI/UX Design Foundations',
    skills: [
      docs(
        'Design Principles',
        'Apply hierarchy, contrast, spacing, typography, color, and consistency to interfaces.',
        10,
        'Material Design Foundations',
        'https://m3.material.io/foundations',
      ),
      docs(
        'User Research',
        'Plan interviews and observations, synthesize evidence, and identify real user needs.',
        12,
        'User Research Basics',
        'https://www.nngroup.com/articles/which-ux-research-methods/',
      ),
      docs(
        'Information Architecture',
        'Organize content, navigation, labels, and task flows around user mental models.',
        10,
        'Information Architecture Basics',
        'https://www.usability.gov/what-and-why/information-architecture.html',
      ),
      docs(
        'Wireframing',
        'Translate requirements and task flows into low-fidelity interface structures.',
        8,
        'Wireframing',
        'https://www.figma.com/resource-library/what-is-wireframing/',
      ),
      docs(
        'Interactive Prototyping',
        'Create realistic interaction prototypes to communicate and validate product behavior.',
        12,
        'Figma Prototyping',
        'https://help.figma.com/hc/en-us/categories/360002051613-Prototyping',
      ),
      docs(
        'Design Systems',
        'Define reusable components, tokens, patterns, documentation, and governance.',
        14,
        'Design Systems',
        'https://www.designsystems.com/',
      ),
      docs(
        'Usability and Accessibility Testing',
        'Evaluate products with users and accessibility checks, then prioritize improvements.',
        12,
        'W3C Accessibility Evaluation',
        'https://www.w3.org/WAI/test-evaluate/',
      ),
    ],
    title: 'UI/UX Designer Foundations',
  },
];

const databaseUrl = process.env.DIRECT_URL;

if (!databaseUrl) {
  throw new Error('DIRECT_URL is required to seed roadmap templates.');
}

const pool = new pg.Pool({ connectionString: databaseUrl });
const prisma = new PrismaClient({ adapter: new PrismaPg(pool) });

async function seedTemplate(template: TemplateSeed): Promise<void> {
  await prisma.$transaction(async (tx) => {
    const roadmapData = {
      description: template.description,
      estimatedWeeks: Math.ceil(
        template.skills.reduce((total, skill) => total + skill.estimatedHours, 0) / 10,
      ),
      goalName: template.title,
      isTemplate: true,
      roleCategory: template.category,
      title: template.title,
      userId: null,
    };
    const existingRoadmap = await tx.roadmap.findFirst({
      select: { id: true },
      where: { isTemplate: true, title: template.title },
    });
    const roadmap = existingRoadmap
      ? await tx.roadmap.update({
          data: roadmapData,
          select: { id: true },
          where: { id: existingRoadmap.id },
        })
      : await tx.roadmap.create({
          data: roadmapData,
          select: { id: true },
        });

    await tx.roadmapNode.deleteMany({ where: { roadmapId: roadmap.id } });

    const groupHours = template.skills.reduce((total, skill) => total + skill.estimatedHours, 0);
    const group = await tx.roadmapNode.create({
      data: {
        description: template.description,
        estimatedHours: groupHours,
        name: template.groupName,
        nodeType: NodeType.GROUP,
        posX: 0,
        posY: 0,
        roadmapId: roadmap.id,
      },
      select: { id: true },
    });

    for (const [index, skillSeed] of template.skills.entries()) {
      const skill = await tx.skill.upsert({
        create: {
          defaultEstimatedHours: skillSeed.estimatedHours,
          description: skillSeed.description,
          name: skillSeed.name,
          roleCategory: template.category,
        },
        update: {
          defaultEstimatedHours: skillSeed.estimatedHours,
          description: skillSeed.description,
        },
        where: { name: skillSeed.name },
      });
      const resource = await tx.resource.findFirst({
        select: { id: true },
        where: {
          skillId: skill.id,
          url: skillSeed.resourceUrl,
        },
      });

      if (resource) {
        await tx.resource.update({
          data: {
            isFree: true,
            isPrimary: true,
            resourceType: skillSeed.resourceType,
            title: skillSeed.resourceTitle,
          },
          where: { id: resource.id },
        });
      } else {
        await tx.resource.create({
          data: {
            isFree: true,
            isPrimary: true,
            resourceType: skillSeed.resourceType,
            skillId: skill.id,
            title: skillSeed.resourceTitle,
            url: skillSeed.resourceUrl,
          },
        });
      }

      await tx.roadmapNode.create({
        data: {
          description: skillSeed.description,
          estimatedHours: skillSeed.estimatedHours,
          name: skillSeed.name,
          nodeType: NodeType.REQUIRED,
          parentId: group.id,
          posX: 0,
          posY: (index + 1) * 120,
          roadmapId: roadmap.id,
          skillId: skill.id,
        },
      });
    }
  });
}

async function main(): Promise<void> {
  for (const template of templates) {
    await seedTemplate(template);
    process.stdout.write(`Seeded template: ${template.title}\n`);
  }
}

main()
  .catch((error: unknown) => {
    process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
