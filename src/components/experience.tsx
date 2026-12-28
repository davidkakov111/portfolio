import {
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineConnector,
  TimelineContent,
  TimelineDot,
  TimelineOppositeContent,
} from "@mui/lab";
import { Box, Typography, Card, CardContent, Button, Chip, Link } from "@mui/material";
import { useState } from "react";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";

type Experience = {
    role: string;
    company: string;
    logo: string;
    link: string;
    period: string;
    summary: string;
    description: {
        listItems: string[];
        techStack: string[];
    };
};

// Example data
const experiences: Experience[] = [
    {
        role: "Full-Stack Developer",
        company: "Skyint Ltd.",
        logo: "/skyintio_logo.webp",
        link: "https://www.skyint.io/",
        period: "Apr 2025 - Present",
        summary: "At Skyint Ltd., I contribute to software development projects for the European Space Agency and commercial clients, including a satellite testing application for the space industry and commercial software applications.",
        description: {listItems: [
            "Architected and developed the host-side software platform for a satellite avionics testing system, primarily building TypeScript Node.js backend services alongside its React frontend.",
            "Architected and developed a modular microservice platform with clearly separated services and asynchronous inter-service communication through a message bus.",
            "Implemented data storage and management using PostgreSQL with TimescaleDB extension, including time-series storage for test events and measurements.",
            "Developed Metrix, a commercial laboratory workflow application for field data collection, automated report generation and measurement analysis, reducing manual reporting and data processing time by over 50%.",
            "Designed and developed Skyint's website.",
            "Worked with ECSS engineering standards and contribute to technical documentation, software specifications, verification documentation and proposal preparation for space-industry projects.",
        ], techStack: ['TypeScript', 'Next.js', 'React', 'Node.js', 'PostgreSQL', 'Prisma', 'Docker']},
    },
    {
        role: "Backend Developer (Freelance)",
        company: "Nexon",
        logo: "/nexonity.webp",
        link: "https://play.google.com/store/apps/details?id=ro.nexon.nexoncommunity&hl=en",
        period: "Jun 2024 - Sep 2024",
        summary: "As a freelance backend developer, I developed the backend for Nexonity, a gamified location-based community app designed to support thousands of users. My work included user management, location-based features, in-app currency and rewards, and push notifications.",
        description: {listItems: [
            'Developed a modular backend using Node.js, NestJS and PostgreSQL.',
            'Implemented user registration, authentication and profile management.',
            'Designed database models and relationships with Prisma ORM for user activity, rewards and in-app currency.',
            'Implemented location-based task restrictions and personalized rewards.',
            'Developed a push notification system.',
            'Set up Docker-based CI/CD pipelines.',
        ], techStack: ['Node.js', 'NestJS', 'TypeScript', 'PostgreSQL', 'Prisma', 'Docker']},
    },
    {
        role: "Full-Stack Developer",
        company: "eBusiness consultancy",
        logo: "/bogozi-attila.webp",
        link: "https://bogozi.com/",
        period: "May 2024 - Apr 2025",
        summary: "Collaborated on multiple projects with bogozi.com, a Transylvanian eBusiness consultancy, contributing to the development of a community-focused search platform, a WordPress-like CMS for eCommerce, and advanced webshop customizations. Delivered solutions that streamlined workflows, minimized manual tasks, and enabled non-technical users to build and manage their own online stores.",
        description: {listItems: [
            'Developed a custom CMS (similar to WordPress) in Angular, enabling non-technical users to build and fully customize their own eCommerce webshops through an admin panel.',
            'Designed and implemented scalable backend systems with Node.js, integrating both MySQL and PostgreSQL databases.',
            'Developed a community-focused platform with its own search engine, database of local websites, and interactive games tied to local folk traditions.',
            'Built and customized webshops and integrations to automate order processing with external factories, reducing manual work and interventions to nearly zero.',
            'Maintained clean, scalable codebases and delivered reliable production-ready systems across multiple projects.'
        ], techStack: ['TypeScript', 'Angular', 'Node.js', 'WP', 'PostgreSQL', 'MySQL']},
    },    
];

// Experience section component
export default function Experience() {
    const [expanded, setExpanded] = useState<Record<number, boolean>>({0: false, 1: false, 2: false});

    return (
        <Box sx={{ mt: 6 }} id="experience">
            <Typography
                variant="h4"
                sx={{ fontWeight: "bold", textAlign: "center", mb: 4 }}
            >
                Experience
            </Typography>

            <Timeline
                position="alternate"
                sx={(theme) => ({
                    px: { xs: 0, sm: 2 },
                    // Alternate splits the row in half. On a phone that leaves
                    // the card too narrow, so keep the rail on the left and
                    // give the card the rest of the width.
                    [theme.breakpoints.down("sm")]: {
                        "& .MuiTimelineItem-root": {
                            minHeight: 70,
                        },
                        "& .MuiTimelineItem-positionAlternate:nth-of-type(even), & .MuiTimelineItem-positionAlternate:nth-of-type(odd)": {
                            flexDirection: "row",
                        },
                        "& .MuiTimelineItem-root::before": {
                            display: "none",
                        },
                        "& .MuiTimelineContent-root": {
                            textAlign: "left",
                            px: 1.5,
                        },
                    },
                })}
            >
                {experiences.map((exp, index) => (
                    <TimelineItem key={index}>
                        {/* Time period sits opposite the card on desktop only */}
                        <TimelineOppositeContent
                            sx={{
                                m: "auto 0",
                                display: { xs: "none", sm: "block" },
                                fontSize: { sm: "1rem", md: "1.2rem" },
                            }}
                            align="right"
                            variant="body2"
                            color="text.secondary"
                        >
                            {exp.period}
                        </TimelineOppositeContent>

                        {/* Line separator */}
                        <TimelineSeparator>
                            <TimelineDot color="primary" />
                            {index !== experiences.length - 1 && <TimelineConnector />}
                        </TimelineSeparator>

                        {/* Experience details */}
                        <TimelineContent sx={{ py: "12px", px: 2 }}>
                            <Card sx={{ borderRadius: 3, boxShadow: 3, textAlign: "left" }}>
                                <CardContent sx={{ px: { xs: 1.5, sm: 2 }, "&:last-child": { pb: { xs: 1.5, sm: 2 } } }}>
                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                        sx={{ display: { xs: "block", sm: "none" }, mb: 0.5, fontSize: "0.8rem" }}
                                    >
                                        {exp.period}
                                    </Typography>
                                    <Typography variant="h6" fontWeight="bold" sx={{ fontSize: { xs: "1rem", sm: "1.25rem", md: "1.5rem" } }}>
                                        {exp.role}
                                    </Typography>
                                    <Typography
                                        variant="subtitle1"
                                        color="text.secondary"
                                        sx={{ display: "flex", alignItems: "center", gap: 1, fontSize: { xs: "0.85rem", sm: "1rem", md: "1.2rem" } }}
                                        >
                                        <Box
                                            component="img"
                                            src={exp.logo}
                                            alt={`${exp.company} logo`}
                                            sx={{ width: 24, height: 24, objectFit: "contain" }}
                                        />
                                        <Link
                                            href={exp.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            color="inherit"
                                            underline="none"
                                            sx={{
                                                cursor: "pointer",
                                                "&:hover": {
                                                    color: "primary.main",
                                                },
                                            }}
                                        >
                                            {exp.company}
                                        </Link>
                                    </Typography>
                                    <Typography component="div" variant="body2" sx={{ mt: 1, fontSize: { xs: "0.875rem", sm: "0.8rem", md: "1rem" } }}>
                                        {exp.summary}

                                        {/* Expandable description */}
                                        {expanded[index] && <>
                                            {exp.description.listItems && (
                                                <Box component="ul" sx={{ mt: 1, pl: 2 }}>
                                                    {exp.description.listItems.map((item, i) => (
                                                        <li key={i}>
                                                            <Typography variant="body2" sx={{ fontSize: { 
                                                                xs: "0.875rem", sm: "0.8rem", md: "1rem" } }}>{item}</Typography>
                                                        </li>
                                                    ))}
                                                </Box>
                                            )}

                                            {exp.description.techStack && (
                                                <Box sx={{ mt: 2, display: "flex", flexWrap: "wrap", gap: 1 }}>
                                                    {exp.description.techStack.map((tech, i) => (
                                                        <Chip key={i} label={tech} size="small" color="primary" sx={{
                                                            fontSize: { xs: "0.75rem", sm: "0.8rem", md: "1rem" },
                                                            height: { xs: 20, sm: 24, md: 28 },
                                                        }}/>
                                                    ))}
                                                </Box>
                                            )}
                                        </>}
                                    </Typography>

                                    {/* Expand / collapse button */}
                                    <Button 
                                        size="small" 
                                        sx={{ mt: 2 }}
                                        onClick={() => setExpanded(prev => ({...prev, [index]: !prev[index]}))} 
                                        endIcon={expanded[index] ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                                    >
                                        {expanded[index] ? "Show Less" : "Show More"}
                                    </Button>
                                </CardContent>
                            </Card>
                        </TimelineContent>
                    </TimelineItem>
                ))}
            </Timeline>
        </Box>
    );
}
