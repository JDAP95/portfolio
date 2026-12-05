import imgP1 from "../assets/projects/catgallery-desktop.png";
import imgP4 from "../assets/projects/catgalleryr.png";
import imgP2 from "../assets/projects/pmr.png";
import imgP3 from "../assets/projects/crm.png";

export interface Project {
    slug: string;
    title: string;
    description: string;
    longDescription: string;
    image: ImageMetadata;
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
        image: imgP1,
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
        image: imgP2,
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
        image: imgP3,
        stack: ["Django", "Tailwind"],
        github: "https://github.com/JDAP95/project-crm-basic",
        demo: "https://crm.juandidevs.es/",
        featured: false,
    },
    {
        slug: "project-4",
        title: "Api Cat Gallery",
        description: "Galería de gatos que consume datos de una API.",
        longDescription: "Galería de gatos que consume datos de una API.",
        image: imgP4,
        stack: ["Vite", "React", "Javascript"],
        github: "https://github.com/JDAP95/Project-react-javascript",
        demo: "https://jdap95.github.io/Project-react-javascript/",
        featured: true,
    },
]