
import {
    Box,
    Typography,
    Paper,
} from '@mui/material';

import { BLUE, BLACK } from '../constants/theme.const';
import Spot from '../assets/achievements/spot.png';

export const AchievementsComponent = (): JSX.Element => {
    return (
        <Box
            sx={{
                minHeight: '100vh',
                width: '100%',
                boxSizing: 'border-box',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                padding: {
                    xs: '80px 20px',
                    sm: '80px 40px',
                    md: '100px 8%',
                },
                backgroundColor: '#f8fafc',
            }}
        >
            {/* Section Heading */}
            <Box
                sx={{
                    textAlign: 'center',
                    marginBottom: { xs: 5, md: 8 },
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
                    Professional Recognition
                </Typography>

                <Typography
                    variant="h3"
                    sx={{
                        color: BLACK,
                        fontWeight: 'bold',
                        fontSize: {
                            xs: '30px',
                            sm: '36px',
                            md: '42px',
                        },
                    }}
                >
                    Achievements
                    <Box
                        component="span"
                        sx={{ color: BLUE }}
                    >
                        .
                    </Box>
                </Typography>

                <Typography
                    sx={{
                        color: '#666',
                        fontSize: '15px',
                        marginTop: 2,
                        maxWidth: '600px',
                        marginX: 'auto',
                        lineHeight: 1.8,
                    }}
                >
                    Recognitions that reflect my dedication,
                    adaptability, and commitment to professional
                    excellence.
                </Typography>
            </Box>

            {/* Achievement Card */}
            <Paper
                elevation={0}
                sx={{
                    maxWidth: '1050px',
                    width: '100%',
                    marginX: 'auto',
                    display: 'flex',
                    flexDirection: {
                        xs: 'column',
                        md: 'row',
                    },
                    alignItems: 'center',
                    gap: {
                        xs: 4,
                        md: 6,
                    },
                    padding: {
                        xs: 2,
                        sm: 3,
                        md: 5,
                    },
                    borderRadius: '16px',
                    border: '1px solid #e5e7eb',
                    backgroundColor: '#fff',
                    boxSizing: 'border-box',
                }}
            >
                {/* Certificate Image */}
                <Box
                    sx={{
                        width: {
                            xs: '100%',
                            md: '45%',
                        },
                        display: 'flex',
                        justifyContent: 'center',
                        flexShrink: 0,
                    }}
                >
                    <Box
                        component="img"
                        src={Spot}
                        alt="Marquee Semiconductor Spot Award Certificate - Quarter 04, 2024"
                        sx={{
                            width: '100%',
                            maxWidth: '380px',
                            height: 'auto',
                            objectFit: 'contain',
                            borderRadius: '6px',
                            boxShadow: '0 8px 25px rgba(0,0,0,0.12)',
                            transition: 'transform 0.3s ease',
                            '&:hover': {
                                transform: 'scale(1.02)',
                            },
                        }}
                    />
                </Box>

                {/* Achievement Details */}
                <Box
                    sx={{
                        flex: 1,
                        width: '100%',
                    }}
                >
                    <Typography
                        sx={{
                            color: BLUE,
                            fontSize: '13px',
                            fontWeight: 'bold',
                            letterSpacing: '2px',
                            textTransform: 'uppercase',
                            marginBottom: 2,
                        }}
                    >
                        Spot Award | Q4 2024
                    </Typography>

                    <Typography
                        variant="h4"
                        sx={{
                            color: BLACK,
                            fontWeight: 'bold',
                            fontSize: {
                                xs: '25px',
                                sm: '30px',
                            },
                            lineHeight: 1.3,
                            marginBottom: 1,
                        }}
                    >
                        Marquee Semiconductor
                    </Typography>

                    <Typography
                        sx={{
                            color: '#777',
                            fontSize: '14px',
                            marginBottom: 3,
                        }}
                    >
                        Quarterly Employee Recognition
                    </Typography>

                    <Box
                        sx={{
                            width: '55px',
                            height: '4px',
                            backgroundColor: BLUE,
                            borderRadius: 2,
                            marginBottom: 3,
                        }}
                    />

                    <Typography
                        sx={{
                            color: '#555',
                            fontSize: '15px',
                            lineHeight: 1.9,
                            marginBottom: 3,
                        }}
                    >
                        Recognized for exceptional adaptability,
                        problem-solving abilities, quick learning,
                        and resilience in handling new challenges
                        and unfamiliar projects.
                    </Typography>

                    <Typography
                        sx={{
                            color: '#555',
                            fontSize: '15px',
                            lineHeight: 1.9,
                            marginBottom: 3,
                        }}
                    >
                        This recognition highlights my ability to
                        adapt to changing responsibilities, develop
                        effective solutions, and consistently
                        contribute to team and organizational goals.
                    </Typography>

                    {/* Recognition Tags */}
                    <Box
                        sx={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: 1,
                        }}
                    >
                        {[
                            'Adaptability',
                            'Problem-Solving',
                            'Quick Learning',
                            'Professional Excellence',
                        ].map((skill) => (
                            <Box
                                key={skill}
                                sx={{
                                    padding: '7px 12px',
                                    borderRadius: '20px',
                                    backgroundColor: '#eaf4fc',
                                    color: BLUE,
                                    fontSize: '12px',
                                    fontWeight: 'bold',
                                }}
                            >
                                {skill}
                            </Box>
                        ))}
                    </Box>
                </Box>
            </Paper>
        </Box>
    );
};
