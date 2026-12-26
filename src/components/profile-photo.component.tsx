
import { Box } from '@mui/material';

import ProfilePhoto from '../assets/home/profile-photo.png';

export const ProfilePhotoComponent = (): JSX.Element => {
    return (
        <Box
            sx={{
                width: '100%',
                minHeight: {
                    xs: 'auto',
                    md: '100vh',
                },
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                boxSizing: 'border-box',
                padding: {
                    xs: '20px 20px 40px',
                    md: '100px 60px 40px',
                },
                overflow: 'hidden',
            }}
        >
            <Box
                component="img"
                src={ProfilePhoto}
                alt="Julienne Silva"
                sx={{
                    display: 'block',
                    width: {
                        xs: 'min(80%, 300px)',
                        sm: 'min(65%, 380px)',
                        md: 'min(100%, 480px)',
                    },
                    height: 'auto',
                    maxHeight: {
                        xs: '45vh',
                        md: '75vh',
                    },
                    objectFit: 'contain',
                }}
            />
        </Box>
    );
};
