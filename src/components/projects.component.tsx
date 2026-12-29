import { Box, Typography } from '@mui/material';

import { BLUE, BLACK } from '../constants/theme.const';

const projects = [
    {
        category: 'Ongoing Project',
        title: 'Network Simulation Tool',
        description:
            'A software application that provides a virtual environment for modeling and simulating network behavior. It enables users to configure network components, adjust communication parameters, and evaluate how different configurations influence system performance.',
        details:
            'The tool simplifies network evaluation by providing a controlled environment for testing different scenarios, analyzing results, and understanding system behavior without requiring physical hardware.',
        technologies: [
            'React',
            'TypeScript',
            'Python',
            'System Simulation',
        ],
    },
    {
        category: 'Published Research | 2023',
        title: 'Filipino Sign Language Recognition Using Machine Learning',
        description:
            'A vision-based mobile application designed to recognize Filipino Sign Language through machine learning. It uses visual input to identify sign language gestures and translate them into understandable information, helping bridge communication gaps between sign language users and non-signers.',
        details:
            'The research explores the application of computer vision and machine learning in developing an accessible technology solution that supports Filipino Sign Language recognition.',
        technologies: [
            'Machine Learning',
            'Computer Vision',
            'Mobile Application Development',
        ],
    },
    {
        category: 'Personal Project',
        title: 'Authify – Authentication System',
        description:
            'A full-stack authentication application designed to provide secure user registration, login, and account management. It implements token-based authentication using JWT, password hashing, and HTTP-only cookies to protect user sessions and sensitive account information.',
        details:
            'The application features protected routes, user profile management, password updates, input validation, and RESTful API integration. It uses a relational database to manage user accounts and authentication data.',
        technologies: [
            'React',
            'TypeScript',
            'Material UI',
            'Node.js',
            'Express.js',
            'PostgreSQL',
            'Prisma ORM',
            'JWT',
            'bcrypt',
        ],
    },
    {
        category: 'Personal Project',
        title: 'DevTrack – Project Management System',
        description:
            'A full-stack project and task management application designed to help users organize projects, manage tasks, and monitor development progress through a centralized dashboard.',
        details:
            'The application supports project creation and management, task tracking, Kanban-style task organization, priority levels, due dates, and task filtering. It features a RESTful backend API with database integration and request validation.',
        technologies: [
            'React',
            'TypeScript',
            'Material UI',
            'Node.js',
            'Express.js',
            'PostgreSQL',
            'Prisma ORM',
            'Zod',
            'REST API',
        ],
    },
    {
        category: 'Personal Project | 2026',
        title: 'APIForge – REST API Development',
        description:
            'A backend-focused application designed to demonstrate the development of structured, maintainable, and scalable RESTful web services using modern backend technologies.',
        details:
            'The project features product and category management endpoints, request validation, PostgreSQL database integration, centralized error handling, API documentation, and automated testing. It uses Prisma ORM for database operations and Zod for request validation.',
        technologies: [
            'Node.js',
            'TypeScript',
            'Express.js',
            'PostgreSQL',
            'Prisma ORM',
            'Zod',
            'REST API',
            'Swagger / OpenAPI',
            'Vitest',
            'Supertest',
        ],
    },
];

export const ProjectsComponent = (): JSX.Element => {
    return (
        <Box
            id="projects"
            sx={{
                width: '100%',
                minHeight: '100vh',
                boxSizing: 'border-box',
                padding: {
                    xs: '100px 20px 50px',
                    md: '120px 100px',
                },
                display: 'flex',
                justifyContent: 'center',
            }}
        >
            <Box
                sx={{
                    width: '100%',
                    maxWidth: '1100px',
                }}
            >
                {/* Section Header */}
                <Box sx={{ marginBottom: 5 }}>
                    <Typography
                        sx={{
                            color: BLUE,
                            fontSize: '13px',
                            fontWeight: 'bold',
                            letterSpacing: '3px',
                            textTransform: 'uppercase',
                            marginBottom: 2,
                        }}
                    >
                        Portfolio
                    </Typography>

                    <Typography
                        variant="h2"
                        sx={{
                            color: BLACK,
                            fontWeight: 'bold',
                            fontSize: {
                                xs: '36px',
                                sm: '44px',
                                md: '52px',
                            },
                            lineHeight: 1.2,
                            marginBottom: 2,
                        }}
                    >
                        My{' '}
                        <Box
                            component="span"
                            sx={{ color: BLUE }}
                        >
                            Projects
                        </Box>
                    </Typography>

                    <Box
                        sx={{
                            width: '70px',
                            height: '5px',
                            backgroundColor: BLUE,
                            borderRadius: 2,
                            marginBottom: 2,
                        }}
                    />

                    <Typography
                        sx={{
                            color: BLACK,
                            fontSize: {
                                xs: '14px',
                                sm: '16px',
                            },
                            lineHeight: 1.8,
                            maxWidth: '650px',
                            opacity: 0.8,
                        }}
                    >
                        A collection of projects, research, and software
                        solutions showcasing my experience in application
                        development, engineering, and technology.
                    </Typography>
                </Box>

                {/* Project Cards */}
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: {
                            xs: '1fr',
                            md: 'repeat(2, 1fr)',
                        },
                        gap: 3,
                    }}
                >
                    {projects.map((project) => (
                        <Box
                            key={project.title}
                            sx={{
                                gridColumn:
                                    project.category === 'Ongoing Project'
                                        ? '1 / -1'
                                        : 'auto',
                                border: '1px solid #E0E0E0',
                                borderRadius: 3,
                                padding: {
                                    xs: 3,
                                    sm: 4,
                                },
                                display: 'flex',
                                flexDirection: 'column',
                                transition: 'all 0.2s ease',
                                '&:hover': {
                                    borderColor: BLUE,
                                    transform: 'translateY(-4px)',
                                    boxShadow:
                                        '0 8px 24px rgba(0, 0, 0, 0.06)',
                                },
                            }}
                        >
                            <Typography
                                sx={{
                                    color: BLUE,
                                    fontSize: '12px',
                                    fontWeight: 'bold',
                                    letterSpacing: '1.5px',
                                    textTransform: 'uppercase',
                                    marginBottom: 2,
                                }}
                            >
                                {project.category}
                            </Typography>

                            <Typography
                                variant="h5"
                                sx={{
                                    color: BLACK,
                                    fontWeight: 'bold',
                                    fontSize: {
                                        xs: '20px',
                                        md: '23px',
                                    },
                                    lineHeight: 1.4,
                                    marginBottom: 2,
                                    overflowWrap: 'break-word',
                                }}
                            >
                                {project.title}
                            </Typography>

                            <Typography
                                sx={{
                                    color: BLACK,
                                    fontSize: '14px',
                                    lineHeight: 1.8,
                                    marginBottom: 2,
                                }}
                            >
                                {project.description}
                            </Typography>

                            <Typography
                                sx={{
                                    color: BLACK,
                                    fontSize: '14px',
                                    lineHeight: 1.8,
                                }}
                            >
                                {project.details}
                            </Typography>

                            {/* Technologies */}
                            <Box
                                sx={{
                                    display: 'flex',
                                    flexWrap: 'wrap',
                                    gap: 1,
                                    marginTop: 'auto',
                                    paddingTop: 3,
                                }}
                            >
                                {project.technologies.map((technology) => (
                                    <Box
                                        key={technology}
                                        sx={{
                                            padding: '6px 12px',
                                            borderRadius: 5,
                                            backgroundColor: '#F0F5FC',
                                            color: BLUE,
                                            fontSize: '11px',
                                            fontWeight: 'bold',
                                        }}
                                    >
                                        {technology}
                                    </Box>
                                ))}
                            </Box>
                        </Box>
                    ))}
                </Box>
            </Box>
        </Box>
    );
};
