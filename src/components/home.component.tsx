
import { Box, Typography } from '@mui/material';

import { BLUE, BLACK } from '../constants/theme.const';
import ProfilePhoto from '../assets/home/profile-photo.png';

import FacebookIcon from '@mui/icons-material/Facebook';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import InstagramIcon from '@mui/icons-material/Instagram';
import GitHubIcon from '@mui/icons-material/GitHub';

export const HomeComponent = (): JSX.Element => {
    const socialLinks = [
        {
            label: 'LinkedIn',
            url: 'https://www.linkedin.com/in/julienne-bernadette-silva-849465211/',
            icon: <LinkedInIcon />,
        },
        {
            label: 'GitHub',
            url: 'https://github.com/julienne-silva?tab=projects',
            icon: <GitHubIcon />,
        },
    ];

    return (
        <Box
            sx={{
                width: '100%',
                minHeight: '100vh',
                boxSizing: 'border-box',
                display: 'flex',
                alignItems: 'center',
                padding: {
                    xs: '100px 20px 50px',
                    md: '120px 100px',
                },
            }}
        >
            <Box
                sx={{
                    width: '100%',
                    maxWidth: '1100px',
                    margin: '0 auto',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexDirection: {
                        xs: 'column-reverse',
                        md: 'row',
                    },
                    gap: {
                        xs: 5,
                        md: 8,
                    },
                }}
            >
                {/* Introduction */}
                <Box
                    sx={{
                        flex: 1,
                        width: '100%',
                    }}
                >
                    <Typography
                        sx={{
                            color: BLUE,
                            fontSize: '14px',
                            fontWeight: 'bold',
                            letterSpacing: '3px',
                            textTransform: 'uppercase',
                            marginBottom: 2,
                        }}
                    >
                        Hello, I'm
                    </Typography>

                    <Typography
                        variant="h1"
                        sx={{
                            color: BLACK,
                            fontSize: {
                                xs: '42px',
                                sm: '60px',
                                md: '80px',
                            },
                            fontWeight: 'bold',
                            lineHeight: 1.15,
                        }}
                    >
                        Julienne{' '}
                        <Box
                            component="span"
                            sx={{ color: BLUE }}
                        >
                            Silva
                        </Box>
                    </Typography>

                    <Box
                        sx={{
                            width: '80px',
                            height: '5px',
                            backgroundColor: BLUE,
                            borderRadius: 2,
                            marginTop: 3,
                            marginBottom: 3,
                        }}
                    />

                    <Typography
                        sx={{
                            color: BLACK,
                            fontSize: {
                                xs: '16px',
                                sm: '18px',
                                md: '20px',
                            },
                            lineHeight: 1.8,
                            maxWidth: '650px',
                        }}
                    >
                        I am a passionate <b>software developer</b> from the
                        Philippines, building applications and developing
                        solutions through technology.
                    </Typography>

                    {/* Social Links */}
                    <Box
                        sx={{
                            display: 'flex',
                            gap: 2,
                            marginTop: 4,
                        }}
                    >
                        {socialLinks.map(({ label, url, icon }) => (
                            <Box
                                key={label}
                                component="a"
                                href={url}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={label}
                                sx={{
                                    width: '42px',
                                    height: '42px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: BLUE,
                                    border: `2px solid ${BLUE}`,
                                    borderRadius: '50%',
                                    transition: 'all 0.2s ease',
                                    '&:hover': {
                                        backgroundColor: BLUE,
                                        color: '#FFFFFF',
                                        transform: 'translateY(-4px)',
                                    },
                                    '& svg': {
                                        fontSize: '22px',
                                    },
                                }}
                            >
                                {icon}
                            </Box>
                        ))}
                    </Box>
                </Box>

                {/* Profile Photo */}
                <Box
                    sx={{
                        flex: 1,
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        width: '100%',
                    }}
                >
                    <Box
                        component="img"
                        src={ProfilePhoto}
                        alt="Julienne Silva"
                        sx={{
                            width: {
                                xs: '240px',
                                sm: '300px',
                                md: '380px',
                            },
                            height: {
                                xs: '240px',
                                sm: '300px',
                                md: '380px',
                            },
                            objectFit: 'cover',
                            objectPosition: 'center top',
                            borderRadius: '50%',
                            border: `6px solid ${BLUE}`,
                            boxShadow: `0 10px 35px ${BLUE}33`,
                        }}
                    />
                </Box>
            </Box>
        </Box>
    );
};
