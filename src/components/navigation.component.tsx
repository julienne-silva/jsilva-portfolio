
import { Box, Button, Typography } from '@mui/material';

import { BLUE, BLACK } from '../constants/theme.const';

const navigationItems = [
    { label: 'Home', id: 'home' },
    { label: 'Experience', id: 'experience' },
    { label: 'Projects', id: 'projects' },
    { label: 'Skills', id: 'skills' },
    { label: 'Education', id: 'education' },
    { label: 'Achievements', id: 'achievements' },
];

export const NavigationComponent = (): JSX.Element => {
    const handleNavigation = (id: string): void => {
        document.getElementById(id)?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
        });
    };

    return (
        <Box
            component="nav"
            sx={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '64px',
                zIndex: 1000,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                boxSizing: 'border-box',
                paddingX: { xs: 2, sm: 3, md: 8 },
                backgroundColor: 'white',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
            }}
        >
            <Typography
                fontWeight="bold"
                fontSize={{ xs: '16px', sm: '18px', md: '22px' }}
                color={BLACK}
                sx={{
                    flexShrink: 0,
                    letterSpacing: '1px',
                }}
            >
                PORTFOLIO
                <Box
                    component="span"
                    sx={{ color: BLUE }}
                >
                    .
                </Box>
            </Typography>

            <Box
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                    gap: { xs: 0, sm: 0.5, md: 2 },
                    marginLeft: { xs: 1, sm: 2, md: 4 },
                    overflowX: 'auto',
                    scrollbarWidth: 'none',
                    '&::-webkit-scrollbar': {
                        display: 'none',
                    },
                }}
            >
                {navigationItems.map((item) => (
                    <Button
                        key={item.id}
                        onClick={() => handleNavigation(item.id)}
                        sx={{
                            color: BLACK,
                            fontSize: {
                                xs: '9px',
                                sm: '11px',
                                md: '14px',
                            },
                            fontWeight: 'bold',
                            minWidth: 'auto',
                            whiteSpace: 'nowrap',
                            flexShrink: 0,
                            paddingX: {
                                xs: 0.5,
                                sm: 1,
                                md: 1.5,
                            },
                            '&:hover': {
                                color: BLUE,
                                backgroundColor: 'transparent',
                            },
                        }}
                    >
                        {item.label}
                    </Button>
                ))}
            </Box>
        </Box>
    );
};
