
import { Box } from '@mui/material';

import { NavigationComponent } from './components/navigation.component';
import { HomeComponent } from './components/home.component';
import { ExperienceComponent } from './components/experience.component';
import { ProjectsComponent } from './components/projects.component';
import { SkillsComponent } from './components/skills.component';
import { EducationComponent } from './components/education.component';
import { AchievementsComponent } from './components/achievements.component';

function App(): JSX.Element {
    return (
        <Box
            sx={{
                width: '100%',
                overflowX: 'hidden',
            }}
        >
            <NavigationComponent />

            {/* Home */}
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
            </Box>

            {/* Experience */}
            <Box
                id="experience"
                sx={{
                    minHeight: '100vh',
                    scrollMarginTop: '64px',
                }}
            >
                <ExperienceComponent />
            </Box>

            {/* Projects */}
            <Box
                id="projects"
                sx={{
                    minHeight: '100vh',
                    scrollMarginTop: '64px',
                }}
            >
                <ProjectsComponent />
            </Box>

            {/* Skills */}
            <Box
                id="skills"
                sx={{
                    minHeight: '100vh',
                    scrollMarginTop: '64px',
                }}
            >
                <SkillsComponent />
            </Box>

            {/* Education */}
            <Box
                id="education"
                sx={{
                    minHeight: '100vh',
                    scrollMarginTop: '64px',
                }}
            >
                <EducationComponent />
            </Box>

            {/* Achievements */}
            <Box
                id="achievements"
                sx={{
                    minHeight: '100vh',
                    scrollMarginTop: '64px',
                }}
            >
                <AchievementsComponent />
            </Box>
        </Box>
    );
}

export default App;
