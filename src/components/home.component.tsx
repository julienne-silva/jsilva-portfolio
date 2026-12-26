
import { Box, Typography } from '@mui/material';

import { BLUE, BLACK } from '../constants/theme.const';

import FacebookIcon from '@mui/icons-material/Facebook';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import InstagramIcon from '@mui/icons-material/Instagram';
import GitHubIcon from '@mui/icons-material/GitHub';

export const HomeComponent = (): JSX.Element => {
    const socialLinks = [
        {
            label: 'Facebook',
            url: 'https://www.facebook.com',
            icon: <FacebookIcon />,
        },
        {
            label: 'LinkedIn',
            url: 'https://www.linkedin.com',
            icon: <LinkedInIcon />,
        },
        {
            label: 'Instagram',
            url: 'https://www.instagram.com/',
            icon: <InstagramIcon />,
        },
        {
            label: 'GitHub',
            url: 'https://github.com',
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
                    Julienne <Box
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
        </Box>
    );
};
