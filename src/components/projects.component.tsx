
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
        technologies: ['React', 'TypeScript', 'Python', 'System Simulation'],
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
                <Typography
                    sx={{
                        color: BLUE,
                        fontSize: '14px',
                        fontWeight: 'bold',
                        letterSpacing: '3px',
                        textTransform: 'uppercase',
                        marginBottom: 1,
                    }}
                >
                    What I've Been Working On
                </Typography>

                <Typography
                    variant="h4"
                    sx={{
                        color: BLACK,
                        fontWeight: 'bold',
                        fontSize: {
                            xs: '26px',
                            sm: '32px',
                            md: '36px',
                        },
                        marginBottom: 4,
                    }}
                >
                    Projects
                </Typography>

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
