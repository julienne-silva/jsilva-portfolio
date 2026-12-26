
import { Box } from '@mui/material';

import { NavigationComponent } from './components/navigation.component';
import { HomeComponent } from './components/home.component';
import { ProfilePhotoComponent } from './components/profile-photo.component';
import { EducationComponent } from './components/education.component';
import { SkillsComponent } from './components/skills.component';
import { ExperienceComponent } from './components/experience.component';
import { ProjectsComponent } from './components/projects.component';

function App(): JSX.Element {
    return (
        <Box
            sx={{
                width: '100%',
                overflowX: 'hidden',
            }}
        >
            <NavigationComponent />

            <Box
                id="home"
                sx={{
                    minHeight: '100vh',
                    display: { xs: 'flex', md: 'flex' },
                    flexDirection: { xs: 'column', md: 'row' },
                    scrollMarginTop: '64px',
                }}
            >
                <HomeComponent />
                <ProfilePhotoComponent />
            </Box>

            <Box
                id="education"
                sx={{
                    minHeight: '100vh',
                    scrollMarginTop: '64px',
                }}
            >
                <EducationComponent />
            </Box>

            <Box
                id="skills"
                sx={{
                    minHeight: '100vh',
                    scrollMarginTop: '64px',
                }}
            >
                <SkillsComponent />
            </Box>

            <Box
                id="experience"
                sx={{
                    minHeight: '100vh',
                    scrollMarginTop: '64px',
                }}
            >
                <ExperienceComponent />
            </Box>

            <Box
                id="projects"
                sx={{
                    minHeight: '100vh',
                    scrollMarginTop: '64px',
                }}
            >
                <ProjectsComponent />
            </Box>
        </Box>
    );
}

export default App;
