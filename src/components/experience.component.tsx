
import { Box, Typography, Divider } from '@mui/material';

import { BLUE, BLACK } from '../constants/theme.const';

const experiences = [
    {
        period: 'May 2023 – August 2023',
        position: 'Software Engineering Intern',
        level: 'INTERNSHIP',
        company: 'Marquee Semiconductor Inc.',
        description:
            'Developed a proof-of-concept virtual emulator for Network-on-Chip (NoC), gaining hands-on experience in software development and system emulation.',
        responsibilities: [
            'Developed a proof-of-concept virtual emulator for NoC.',
            'Applied programming concepts to simulate and evaluate system behavior.',
            'Gained practical experience in software development and engineering workflows.',
        ],
    },
    {
        period: 'January 2024 – March 2026',
        position: 'Software Engineer I',
        level: 'JUNIOR LEVEL',
        company: 'Marquee Semiconductor Inc.',
        description:
            'Started with backend development before transitioning to frontend development, gradually taking on full-stack responsibilities.',
        responsibilities: [
            'Developed backend scripts and automation utilities.',
            'Worked on simple database migrations and backend data management.',
            'Implemented business logic across server-side components.',
            'Integrated APIs and developed frontend features and user interfaces.',
        ],
    },
    {
        period: 'April 2026 – Present',
        position: 'Software Engineer II',
        level: 'MID LEVEL',
        company: 'Marquee Semiconductor Inc.',
        description:
            'Took on more complex, end-to-end feature development, contributing across the entire application stack, from database design to frontend implementation.',
        responsibilities: [
            'Developed end-to-end application features, from database creation to frontend implementation.',
            'Designed and implemented database structures and migrations.',
            'Developed backend services, business logic, and API integrations.',
            'Implemented frontend functionality and integrated it with backend services.',
            'Handled more complex development tasks across the application stack.',
        ],
    },
];

export const ExperienceComponent = (): JSX.Element => {
    return (
        <Box
            sx={{
                width: '100%',
                minHeight: '100vh',
                padding: {
                    xs: '100px 20px 50px',
                    md: '120px 100px',
                },
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                backgroundColor: '#FFFFFF',
                boxSizing: 'border-box',
            }}
        >
            {/* Section Heading */}
            <Box marginBottom={5}>
                <Typography
                    fontSize={{ xs: '14px', md: '16px' }}
                    fontWeight="bold"
                    color={BLUE}
                    letterSpacing={3}
                >
                    MY CAREER JOURNEY
                </Typography>

                <Typography
                    fontSize={{ xs: '36px', md: '60px' }}
                    fontWeight="bold"
                    color={BLACK}
                >
                    Experience<span style={{ color: BLUE }}>.</span>
                </Typography>

                <Box
                    sx={{
                        width: '70px',
                        height: '5px',
                        backgroundColor: BLUE,
                        marginTop: 1,
                        borderRadius: 5,
                    }}
                />

                <Typography
                    color="text.secondary"
                    fontSize={{ xs: '14px', md: '16px' }}
                    marginTop={2}
                >
                    My professional journey, from early engineering
                    experience to developing end-to-end software solutions.
                </Typography>
            </Box>

            {/* Experience Timeline */}
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 3,
                }}
            >
                {experiences.map((experience, index) => (
                    <Box
                        key={experience.position}
                        sx={{
                            display: 'grid',
                            gridTemplateColumns: {
                                xs: '1fr',
                                md: '220px 1fr',
                            },
                            gap: { xs: 2, md: 4 },
                        }}
                    >
                        {/* Timeline Period */}
                        <Box
                            sx={{
                                display: 'flex',
                                gap: 2,
                                alignItems: 'flex-start',
                            }}
                        >
                            <Box
                                sx={{
                                    display: {
                                        xs: 'none',
                                        md: 'flex',
                                    },
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    height: '100%',
                                }}
                            >
                                <Box
                                    sx={{
                                        width: 14,
                                        height: 14,
                                        borderRadius: '50%',
                                        backgroundColor: BLUE,
                                        border: '3px solid #DBEAFE',
                                        flexShrink: 0,
                                    }}
                                />

                                {index !== experiences.length - 1 && (
                                    <Box
                                        sx={{
                                            width: '2px',
                                            flexGrow: 1,
                                            minHeight: '100px',
                                            backgroundColor: '#E5E7EB',
                                        }}
                                    />
                                )}
                            </Box>

                            <Box>
                                <Typography
                                    fontSize="13px"
                                    fontWeight="bold"
                                    color={BLUE}
                                >
                                    {experience.period}
                                </Typography>
                            </Box>
                        </Box>

                        {/* Experience Details */}
                        <Box
                            sx={{
                                padding: { xs: 3, md: 4 },
                                border: '1px solid #E5E7EB',
                                borderRadius: 3,
                                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.04)',
                                display: 'flex',
                                flexDirection: 'column',
                                transition: '0.3s ease',
                                '&:hover': {
                                    transform: 'translateY(-5px)',
                                    boxShadow: '0 8px 25px rgba(0, 0, 0, 0.08)',
                                    borderColor: BLUE,
                                },
                            }}
                        >
                            <Typography
                                fontSize="12px"
                                fontWeight="bold"
                                letterSpacing={2}
                                color={BLUE}
                            >
                                {experience.level}
                            </Typography>

                            <Typography
                                fontSize={{ xs: '22px', md: '28px' }}
                                fontWeight="bold"
                                color={BLACK}
                                marginTop={1}
                            >
                                {experience.position}
                            </Typography>

                            <Typography
                                fontSize="15px"
                                fontWeight="medium"
                                color="text.secondary"
                                marginTop={0.5}
                            >
                                {experience.company}
                            </Typography>

                            <Divider sx={{ marginY: 2.5 }} />

                            <Typography
                                fontSize="14px"
                                color="text.secondary"
                                lineHeight={1.8}
                                marginBottom={2}
                            >
                                {experience.description}
                            </Typography>

                            <Typography
                                fontSize="15px"
                                fontWeight="bold"
                                color={BLACK}
                                marginBottom={1.5}
                            >
                                Key Responsibilities
                            </Typography>

                            <Box
                                display="flex"
                                flexDirection="column"
                                gap={1.5}
                            >
                                {experience.responsibilities.map(
                                    (responsibility) => (
                                        <Box
                                            key={responsibility}
                                            display="flex"
                                            alignItems="flex-start"
                                            gap={1.5}
                                        >
                                            <Box
                                                sx={{
                                                    width: 7,
                                                    height: 7,
                                                    borderRadius: '50%',
                                                    backgroundColor: BLUE,
                                                    marginTop: '7px',
                                                    flexShrink: 0,
                                                }}
                                            />

                                            <Typography
                                                fontSize="14px"
                                                color={BLACK}
                                                lineHeight={1.7}
                                            >
                                                {responsibility}
                                            </Typography>
                                        </Box>
                                    )
                                )}
                            </Box>
                        </Box>
                    </Box>
                ))}
            </Box>
        </Box>
    );
};
