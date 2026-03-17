export interface Project {
    slug: string;
    title: string;
    description: string;
    longDescription: string;
    image: string;
    stack: string[];
    github?: string;
    demo?: string;
    featured: boolean;
}

export const projects: Project[] = [
    {
        slug: "project-1",
        title: "Api Cat Gallery",
        description: "Galería de gatos que consume datos de una API.",
        longDescription: "Galería de gatos que consume datos de una API.",
        image: "/projects/proyecto1.png",
        stack: ["Vite", "Vanilla", "Javascript"],
        github: "https://github.com/JDAP95/Javascript-Project",
        demo: "https://jdap95.github.io/Javascript-Project/dist/",
        featured: true,
    },    
    {
        slug: "project-2",
        title: "Project Manager Platform",
        description: "Sistema de gestión de proyectos con roles, mensajería interna y dashboards.",
        longDescription: "Galería de gatos que consume datos de una API.",
        image: "/projects/proyecto2.png",
        stack: ["Django", "Javascript", "Tailwind"],
        github: "#",
        demo: "#",
        featured: true,
    },
    {
        slug: "project-3",
        title: "CRM",
        description: "Sistema de gestión de clientes orientados a equipos comerciales con roles.",
        longDescription: "Sistema de gestión de clientes orientados a equipos comerciales con roles.",
        image: "/projects/proyecto3.png",
        stack: ["Django", "Tailwind"],
        github: "https://github.com/JDAP95/project-crm-basic",
        demo: "https://crm.juandidevs.es/",
        featured: false,
    },
]