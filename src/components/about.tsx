import { Box, Container, Typography } from "@mui/material";

// About section component
export default function About() {
    return (
        <Box
            id="about"
            component="section"
            sx={{
                py: { xs: 6, md: 10 }, // padding top & bottom
                textAlign: "center",
                backgroundColor: "transparent", // keep same flow as other sections
            }}
        >
            <Container maxWidth="md">
                <Typography
                    variant="h4"
                    sx={{
                        fontWeight: "bold",
                        mb: 2,
                    }}
                >
                    About Me
                </Typography>
        
                <Typography
                    variant="body1"
                    sx={{
                        fontSize: { xs: "1rem", md: "1.25rem" },
                        lineHeight: 1.6,
                        color: "text.secondary",
                    }}
                >
                    I’m David Kovacs — a Full-Stack Developer working primarily in the TypeScript and JavaScript
                    ecosystem. My experience spans the software development lifecycle, with projects 
                    in the space industry and commercial applications across areas such as SaaS, Web3 and AI. 
                    I bring the quality discipline of space projects to all my work.
                </Typography>
            </Container>
        </Box>
    );
}
