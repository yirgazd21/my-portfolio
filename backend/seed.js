import 'dotenv/config';
import mongoose from 'mongoose';
import AdminUser from './models/AdminUser.js';
import Project from './models/Project.js';
import Skill from './models/Skill.js';
import Experience from './models/Experience.js';
import connectDB from './config/db.js';

await connectDB();

const seed = async () => {
  try {
    // Clear existing data
    await Promise.all([
      AdminUser.deleteMany(),
      Project.deleteMany(),
      Skill.deleteMany(),
      Experience.deleteMany(),
    ]);
    console.log('🗑️  Cleared existing data');

    // ─── Admin User ───────────────────────────────────────────────
    await AdminUser.create({
      username: 'admin',
      email: 'admin@portfolio.dev',
      password: 'Admin@1234', // Change after first login!
    });
    console.log('👤 Admin user created  →  email: admin@portfolio.dev  |  password: Admin@1234');

    // ─── Skills ───────────────────────────────────────────────────
    const skills = await Skill.insertMany([
      // Languages
      { name: 'JavaScript', icon: 'ri-javascript-line', proficiency: 92, category: 'Languages', major: true, order: 1 },
      { name: 'TypeScript', icon: '📘', proficiency: 88, category: 'Languages', major: true, order: 2 },
      { name: 'Python', icon: '🐍', proficiency: 85, category: 'Languages', major: true, order: 3 },
      { name: 'Kotlin', icon: '🟣', proficiency: 84, category: 'Languages', major: true, order: 4 },
      { name: 'Java', icon: '☕', proficiency: 82, category: 'Languages', major: false, order: 5 },
      { name: 'PHP', icon: '🐘', proficiency: 78, category: 'Languages', major: false, order: 6 },
      { name: 'C++', icon: '⚡', proficiency: 75, category: 'Languages', major: false, order: 7 },
      { name: 'C#', icon: '🎯', proficiency: 72, category: 'Languages', major: false, order: 8 },

      // Frontend
      { name: 'React', icon: 'ri-reactjs-line', proficiency: 92, category: 'Frontend', major: true, order: 9 },
      { name: 'Next.js', icon: '▲', proficiency: 86, category: 'Frontend', major: true, order: 10 },
      { name: 'Tailwind CSS', icon: '🎨', proficiency: 90, category: 'Frontend', major: false, order: 11 },

      // Backend
      { name: 'Node.js', icon: 'ri-nodejs-line', proficiency: 90, category: 'Backend', major: true, order: 12 },
      { name: 'Express.js', icon: '🚂', proficiency: 89, category: 'Backend', major: true, order: 13 },
      { name: 'REST APIs & JWT', icon: '🔐', proficiency: 90, category: 'Backend', major: false, order: 14 },
      { name: 'Socket.IO', icon: '🔌', proficiency: 84, category: 'Backend', major: false, order: 15 },
      { name: 'FastAPI', icon: '⚡', proficiency: 78, category: 'Backend', major: false, order: 16 },

      // Database
      { name: 'MongoDB', icon: '🍃', proficiency: 88, category: 'Database', major: true, order: 17 },
      { name: 'PostgreSQL', icon: '🐘', proficiency: 82, category: 'Database', major: true, order: 18 },
      { name: 'Prisma', icon: '🔺', proficiency: 84, category: 'Database', major: false, order: 19 },
      { name: 'MySQL', icon: '🗄️', proficiency: 82, category: 'Database', major: false, order: 20 },
      { name: 'SQLite', icon: '💾', proficiency: 80, category: 'Database', major: false, order: 21 },

      // Mobile
      { name: 'Android SDK', icon: '🤖', proficiency: 84, category: 'Mobile', major: true, order: 22 },
      { name: 'React Native', icon: '📱', proficiency: 78, category: 'Mobile', major: false, order: 23 },
      { name: 'Room & Coroutines', icon: '🧩', proficiency: 82, category: 'Mobile', major: false, order: 24 },
      { name: 'StateFlow & Accessibility', icon: '♿', proficiency: 78, category: 'Mobile', major: false, order: 25 },

      // Tools
      { name: 'Git & GitHub', icon: 'ri-git-branch-line', proficiency: 94, category: 'Tools', major: true, order: 26 },
      { name: 'MVC Architecture', icon: '🏗️', proficiency: 86, category: 'Tools', major: false, order: 27 },
    ]);
    console.log(`🛠️  ${skills.length} skills created`);

    // ─── Experience & Education ────────────────────────────────────
    const experiences = await Experience.insertMany([
      {
        type: 'work',
        title: 'Full-Stack Development',
        organization: 'Web & Distributed Systems Projects',
        location: 'Debre Birhan, Ethiopia',
        startDate: new Date('2023-01-01'),
        current: true,
        description:
          'Designing and building scalable web applications including multi-vendor marketplaces, real-time collaborative editors, and modular university platforms using MERN, Next.js, and PostgreSQL.',
        skills: ['React', 'Next.js', 'Node.js', 'Express', 'MongoDB', 'PostgreSQL'],
        order: 1,
      },
      {
        type: 'work',
        title: 'Mobile App Development',
        organization: 'Android & Cross-Platform Projects',
        location: 'Debre Birhan, Ethiopia',
        startDate: new Date('2024-01-01'),
        current: true,
        description:
          'Developing native Android applications with Kotlin, Room, Coroutines, StateFlow, and Accessibility Services, alongside cross-platform mobile apps with React Native.',
        skills: ['Kotlin', 'Android SDK', 'Room', 'Coroutines', 'StateFlow', 'React Native'],
        order: 2,
      },
      {
        type: 'work',
        title: 'Machine Learning',
        organization: 'Applied AI & Intelligent Systems',
        location: 'Debre Birhan, Ethiopia',
        startDate: new Date('2024-06-01'),
        current: true,
        description:
          'Integrating AI and machine learning capabilities into real-world applications, including intelligent bookmark tagging, conversational library search, FastAPI services, and content analysis.',
        skills: ['Python', 'FastAPI', 'Gemini AI', 'Machine Learning', 'REST APIs'],
        order: 3,
      },
      {
        type: 'education',
        title: 'Software Development (B.Sc. Software Engineering)',
        organization: 'Software Engineering Program',
        location: 'Ethiopia',
        startDate: new Date('2022-09-01'),
        current: true,
        description:
          'Focused on software development, data structures, algorithms, database systems, MVC and modular monolith architecture, and collaborative team engineering.',
        skills: ['Software Architecture', 'Algorithms', 'Data Structures', 'MVC', 'SQL/NoSQL'],
        order: 4,
      },
    ]);
    console.log(`📚 ${experiences.length} experience entries created`);

    // ─── Projects ─────────────────────────────────────────────────
    const projects = await Project.insertMany([
      {
        title: 'Gulit E-Commerce',
        shortDescription: 'A multi-vendor online marketplace where sellers list products and buyers shop in one place.',
        description:
          'A multi-vendor online marketplace where sellers list products and buyers shop in one place. It has separate buyer, seller and admin portals, seller verification, and server failover with write mirroring for reliability.',
        images: [
          'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800',
        ],
        sourceCodeLink: 'https://github.com/yirgazd21/Distributed-Gulit_ecommerce',
        liveLink: 'https://gulitecommerce.vercel.app/',
        techStack: ['MongoDB', 'Express', 'React', 'Node.js'],
        category: 'Web App',
        featured: true,
        order: 1,
        reviews: [],
      },
      {
        title: 'SyncWrite',
        shortDescription: 'A collaborative document editor where several people write together in real time.',
        description:
          'A collaborative document editor where several people write together in real time. It offers live presence, role-based sharing, revision history and export to PDF, Word or Markdown.',
        images: [
          'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800',
        ],
        sourceCodeLink: 'https://github.com/yirgazd21/Real-time-collaborative-document-editor',
        liveLink: 'https://syncwrite-ruddy.vercel.app/',
        techStack: ['React', 'TipTap', 'Express', 'Socket.IO', 'MongoDB'],
        category: 'Web App',
        featured: true,
        order: 2,
        reviews: [],
      },
      {
        title: 'SmartBookmark',
        shortDescription: 'A bookmark and knowledge manager that keeps saved links organized and easy to find.',
        description:
          'A bookmark and knowledge manager that keeps saved links organized and easy to find. AI tags and summarizes them, you can chat with your library, search it, and import or export from your browser.',
        images: [
          'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800',
        ],
        sourceCodeLink: 'https://github.com/yirgazd21/smart-bookmark---resource-manager',
        liveLink: 'https://smartbookmark-kappa-five.vercel.app/',
        techStack: ['React', 'Express', 'MongoDB', 'Gemini AI'],
        category: 'ML/AI',
        featured: true,
        order: 3,
        reviews: [],
      },
      {
        title: 'HomeLink Ethiopia',
        shortDescription: 'A housing platform for Ethiopia that connects tenants, landlords and property managers.',
        description:
          'A housing platform for Ethiopia that connects tenants, landlords and property managers, bringing the search for and management of rental homes online.',
        images: [
          'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800',
        ],
        sourceCodeLink: 'https://github.com/HomeLink-Ethiopia/HomeLink-Ethiopia',
        liveLink: 'https://homelink-et.vercel.app/',
        techStack: ['Next.js', 'React', 'Express', 'MongoDB', 'FastAPI'],
        category: 'Web App',
        featured: false,
        order: 4,
        reviews: [],
      },
      {
        title: 'Internship Management System (SEIMS)',
        shortDescription: 'A team-built platform for managing university internships.',
        description:
          'A team-built platform for managing university internships. It covers student management, tasks, attendance, submission reviews and performance evaluation, using a decoupled modular monolith architecture.',
        images: [
          'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800',
        ],
        sourceCodeLink: 'https://github.com/DBU-SE-Internship/SE-internship-management-system',
        techStack: ['Next.js', 'TypeScript', 'Express', 'PostgreSQL', 'Prisma', 'Socket.IO'],
        category: 'Web App',
        featured: false,
        order: 5,
        reviews: [],
      },
      {
        title: 'SafeLense AI',
        shortDescription: 'An Android app that monitors selected apps and warns when visible text matches configurable keyword rules.',
        description:
          'An Android app that monitors selected apps and warns when visible text matches configurable keyword rules. Visual content analysis is the next planned step.',
        images: [
          'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800',
        ],
        techStack: ['Kotlin', 'Android SDK', 'Room', 'Coroutines'],
        category: 'Mobile App',
        featured: false,
        order: 6,
        reviews: [],
      },
    ]);
    console.log(`🚀 ${projects.length} projects created`);

    console.log('\n✅ Database seeded successfully!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('Admin Login:');
    console.log('  Email   : admin@portfolio.dev');
    console.log('  Password: Admin@1234');
    console.log('  Route   : /admin/login');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
  } catch (err) {
    console.error('❌ Seed error:', err);
  } finally {
    await mongoose.connection.close();
  }
};

seed();
