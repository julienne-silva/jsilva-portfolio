
import { Box, Typography, Divider } from '@mui/material';

import { BLUE, BLACK } from '../constants/theme.const';

export const EducationComponent = (): JSX.Element => {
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
                    MY BACKGROUND
                </Typography>

                <Typography
                    fontSize={{ xs: '36px', md: '60px' }}
                    fontWeight="bold"
                    color={BLACK}
                >
                    Education<span style={{ color: BLUE }}>.</span>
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
            </Box>

            {/* Education Cards */}
            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: {
                        xs: '1fr',
                        md: '0.8fr 1.2fr',
                    },
                    gap: 3,
                    width: '100%',
                }}
            >
                {/* High School */}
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
                        },
                    }}
                >
                    <Typography
                        color={BLUE}
                        fontSize="14px"
                        fontWeight="bold"
                        letterSpacing={2}
                    >
                        SECONDARY EDUCATION
                    </Typography>

                    <Typography
                        fontSize={{ xs: '25px', md: '30px' }}
                        fontWeight="bold"
                        color={BLACK}
                        marginTop={2}
                    >
                        De La Salle Lipa
                    </Typography>

                    <Typography
                        color="text.secondary"
                        fontSize="15px"
                        marginTop={1}
                    >
                        High School
                    </Typography>

                    <Divider sx={{ marginY: 3 }} />

                    <Box display="flex" flexDirection="column" gap={2}>
                        <Box display="flex" alignItems="center" gap={1.5}>
                            <Box
                                sx={{
                                    width: 8,
                                    height: 8,
                                    borderRadius: '50%',
                                    backgroundColor: BLUE,
                                    flexShrink: 0,
                                }}
                            />
                            <Typography color={BLACK} fontSize="15px">
                                Academic Scholar
                            </Typography>
                        </Box>

                        <Box display="flex" alignItems="center" gap={1.5}>
                            <Box
                                sx={{
                                    width: 8,
                                    height: 8,
                                    borderRadius: '50%',
                                    backgroundColor: BLUE,
                                    flexShrink: 0,
                                }}
                            />
                            <Typography color={BLACK} fontSize="15px">
                                Graduated With Honors
                            </Typography>
                        </Box>
                    </Box>
                </Box>

                {/* College */}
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
                        },
                    }}
                >
                    <Typography
                        color={BLUE}
                        fontSize="14px"
                        fontWeight="bold"
                        letterSpacing={2}
                    >
                        TERTIARY EDUCATION
                    </Typography>

                    <Typography
                        fontSize={{ xs: '25px', md: '30px' }}
                        fontWeight="bold"
                        color={BLACK}
                        marginTop={2}
                    >
                        De La Salle University - Manila
                    </Typography>

                    <Typography
                        color="text.secondary"
                        fontSize="15px"
                        marginTop={1}
                    >
                        College
                    </Typography>

                    <Divider sx={{ marginY: 3 }} />

                    {/* Academic Achievement */}
                    <Typography
                        fontSize="16px"
                        fontWeight="bold"
                        color={BLUE}
                        marginBottom={1.5}
                    >
                        Academic Achievement
                    </Typography>

                    <Box display="flex" alignItems="center" gap={1.5}>
                        <Box
                            sx={{
                                width: 8,
                                height: 8,
                                borderRadius: '50%',
                                backgroundColor: BLUE,
                                flexShrink: 0,
                            }}
                        />
                        <Typography color={BLACK} fontSize="15px">
                            Graduated Magna Cum Laude
                        </Typography>
                    </Box>

                    {/* Research Publication */}
                    <Typography
                        fontSize="16px"
                        fontWeight="bold"
                        color={BLUE}
                        marginTop={3}
                        marginBottom={1.5}
                    >
                        Research Publication
                    </Typography>

                    <Typography
                        fontSize="14px"
                        color={BLACK}
                        lineHeight={1.8}
                    >
                        Bautista, A. M., Bautista, M., <b>Silva, J. B.</b>,
                        Torre, J. E., & Cabatuan, M. (2023).
                        <i>
                            {' '}Development of Vision-Based Mobile Application
                            for Filipino Sign Language Recognition Using
                            Machine Learning.
                        </i>
                        {' '}2021 IEEE 13th International Conference on
                        Humanoid, Nanotechnology, Information Technology,
                        Communication and Control, Environment, and
                        Management (HNICEM), 1–6.
                    </Typography>

                    <Box marginTop={1}>
                        <a
                            href="https://doi.org/10.1109/hnicem60674.2023.10589036"
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                                color: BLUE,
                                fontSize: '14px',
                                fontWeight: 'bold',
                                textDecoration: 'none',
                            }}
                        >
                            View Published Research →
                        </a>
                    </Box>

                    {/* Organization */}
                    <Typography
                        fontSize="16px"
                        fontWeight="bold"
                        color={BLUE}
                        marginTop={3}
                        marginBottom={1.5}
                    >
                        Leadership & Involvement
                    </Typography>

                    <Box display="flex" alignItems="center" gap={1.5}>
                        <Box
                            sx={{
                                width: 8,
                                height: 8,
                                borderRadius: '50%',
                                backgroundColor: BLUE,
                                flexShrink: 0,
                            }}
                        />
                        <Typography color={BLACK} fontSize="15px">
                            Junior Finance Officer – ACCESS Organization
                        </Typography>
                    </Box>
                </Box>
            </Box>
        </Box>
    );
};
