
import { Box, Typography, Divider } from '@mui/material';

import { BLUE, BLACK } from '../constants/theme.const';
import { skillsIcon } from '../constants/icons.const';

const getSkillDescription = (name: string): string => {
    const skill = name.toLowerCase().replace(/\s+/g, '');

    const descriptions: Record<string, string> = {
    reactjs: 'Build responsive, reusable frontend components and user interfaces.',
    redux: 'Manage application state and coordinate data across frontend components.',
    materialui: 'Build consistent, responsive interfaces using reusable Material UI components.',
    html5: 'Structure web pages and organize semantic content.',
    css3: 'Style interfaces and implement responsive layouts.',
    javascript: 'Develop application logic, interactive features, and frontend functionality.',
    nodejs: 'Build and run server-side JavaScript applications and backend functionality.',
    expressjs: 'Develop backend APIs and organize server-side routes and middleware.',
    postgresql: 'Work with relational databases, queries, and application data.',
    github: 'Manage source code, version control, and collaborative development.',
    gitlab: 'Manage repositories, version control, and collaborative development workflows.',
    python: 'Earlier experience writing simple scripts to automate tasks.',
    'c/c++': 'Earlier programming experience, including C/C++ development.',
    systemc: 'Used SystemC for virtual emulation during earlier development work.',
    };

    return descriptions[skill] ??
        'Acquired foundational knowledge and practical experience through academic coursework and school projects.';
};

const professionalSkills = [
  'ReactJS',
  'Redux',
  'Material UI',
  'HTML5',
  'CSS3',
  'JavaScript',
  'NodeJS',
  'ExpressJS',
  'PostgreSQL',
  'GitHub',
  'GitLab',
];

const foundationalSkills = [
  'Python',
  'C/C++',
  'SystemC',
];

export const SkillsComponent = (): JSX.Element => {
    const skillGroups = [
        {
            title: 'Professional Experience',
            subtitle: 'Technologies utilized in software development work',
            skills: professionalSkills,
        },
        {
            title: 'Foundational Development Experience',
            subtitle: 'Technologies used in earlier development experience',
            skills: foundationalSkills,
        },
    ];

    const getSkillIcon = (name: string) => {
        const normalizedName = name.toLowerCase().replace(/[\s_-]/g, '');

        return Object.values(skillsIcon).find(
            (tech) =>
                tech.name.toLowerCase().replace(/[\s_-]/g, '') === normalizedName
        )?.icon;
    };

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
                    TECHNICAL EXPERTISE
                </Typography>

                <Typography
                    fontSize={{ xs: '36px', md: '60px' }}
                    fontWeight="bold"
                    color={BLACK}
                >
                    Skills<span style={{ color: BLUE }}>.</span>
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
                    Technologies and tools I have worked with throughout
                    my professional and academic journey.
                </Typography>
            </Box>

            {/* Professional and Foundational Skills */}
            {skillGroups.map((group) => (
                <Box key={group.title} marginBottom={4}>
                    <Typography
                        fontSize={{ xs: '20px', md: '24px' }}
                        fontWeight="bold"
                        color={BLACK}
                    >
                        {group.title}
                    </Typography>

                    <Typography
                        fontSize="14px"
                        color="text.secondary"
                        marginTop={0.5}
                        marginBottom={2}
                    >
                        {group.subtitle}
                    </Typography>

                    <Box
                        sx={{
                            display: 'grid',
                            gridTemplateColumns: {
                                xs: '1fr',
                                sm: 'repeat(2, 1fr)',
                                lg: 'repeat(3, 1fr)',
                            },
                            gap: 2,
                        }}
                    >
                        {group.skills.map((skill) => {
                            const icon = getSkillIcon(skill);

                            return (
                                <Box
                                    key={skill}
                                    sx={{
                                        display: 'flex',
                                        alignItems: 'flex-start',
                                        gap: 2,
                                        padding: 2.5,
                                        border: '1px solid #E5E7EB',
                                        borderRadius: 2,
                                        backgroundColor: '#FFFFFF',
                                        transition: '0.2s ease',
                                        '&:hover': {
                                            borderColor: BLUE,
                                            boxShadow: '0 4px 15px rgba(0,0,0,0.06)',
                                        },
                                    }}
                                >
                                    {icon && (
                                        <Box
                                            component="img"
                                            src={icon}
                                            alt={skill}
                                            sx={{
                                                width: 38,
                                                height: 38,
                                                objectFit: 'contain',
                                                flexShrink: 0,
                                            }}
                                        />
                                    )}

                                    <Box>
                                        <Typography
                                            fontSize="16px"
                                            fontWeight="bold"
                                            color={BLACK}
                                        >
                                            {skill}
                                        </Typography>

                                        <Typography
                                            fontSize="13px"
                                            color="text.secondary"
                                            lineHeight={1.7}
                                            marginTop={0.5}
                                        >
                                            {getSkillDescription(skill)}
                                        </Typography>
                                    </Box>
                                </Box>
                            );
                        })}
                    </Box>
                </Box>
            ))}

            <Divider sx={{ marginY: 3 }} />

            {/* Academic Skills */}
            <Box>
                <Typography
                    fontSize={{ xs: '20px', md: '24px' }}
                    fontWeight="bold"
                    color={BLACK}
                >
                    Academic Knowledge
                </Typography>

                <Typography
                    fontSize="14px"
                    color="text.secondary"
                    marginTop={0.5}
                    marginBottom={2}
                >
                    Additional technologies and tools introduced through
                    academic coursework and school projects.
                </Typography>

                <Box
                    sx={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: 1.5,
                    }}
                >
                    {Object.values(skillsIcon)
                        .filter((tech) => {
                            const excludedSkills = [
                                ...professionalSkills,
                                ...foundationalSkills,
                            ];

                            return !excludedSkills.some(
                                (skill) =>
                                    skill.toLowerCase().replace(/[\s_-]/g, '') ===
                                    tech.name.toLowerCase().replace(/[\s_-]/g, '')
                            );
                        })
                        .map((tech) => (
                            <Box
                                key={tech.name}
                                sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 1,
                                    padding: '10px 14px',
                                    border: '1px solid #E5E7EB',
                                    borderRadius: 2,
                                    backgroundColor: '#F9FAFB',
                                }}
                            >
                                <Box
                                    component="img"
                                    src={tech.icon}
                                    alt={tech.name}
                                    sx={{
                                        width: 22,
                                        height: 22,
                                        objectFit: 'contain',
                                    }}
                                />

                                <Typography
                                    fontSize="13px"
                                    fontWeight="medium"
                                    color={BLACK}
                                >
                                    {tech.name}
                                </Typography>
                            </Box>
                        ))}
                </Box>

                <Typography
                    fontSize="13px"
                    color="text.secondary"
                    marginTop={2}
                    lineHeight={1.7}
                >
                    These technologies and tools represent foundational
                    knowledge acquired through academic coursework,
                    laboratory activities, and school projects.
                </Typography>
            </Box>
        </Box>
    );
};
