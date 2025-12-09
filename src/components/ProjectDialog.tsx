import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

interface Project {
  title: string;
  category: string;
  description: string;
  images: string[];
  link?: string; // Ajout de l'optionnel pour le lien du projet
}

interface ProjectDialogProps {
  project: Project | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const ProjectDialog = ({ project, open, onOpenChange }: ProjectDialogProps) => {
  if (!project) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl w-full bg-card border-border">
        <DialogHeader>
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
            <span className="text-primary">Portfolio</span>
            <span>&gt;</span>
            <span>PROJECTS</span>
          </div>
          <DialogTitle className="font-display text-4xl md:text-5xl text-foreground">
            {project.title}
          </DialogTitle>
        </DialogHeader>

        {/* Image Carousel */}
        <div className="relative my-4">
          <Carousel className="w-full">
            <CarouselContent>
              {project.images.map((image, index) => (
                <CarouselItem key={index}>
                  <div className="aspect-video bg-secondary border border-border overflow-hidden">
                    <img
                      src={image}
                      alt={`${project.title} - Image ${index + 1}`}
                      className="w-full h-full object-contain"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-2 bg-background/80 border-border hover:bg-primary hover:text-primary-foreground" />
            <CarouselNext className="right-2 bg-background/80 border-border hover:bg-primary hover:text-primary-foreground" />
          </Carousel>
        </div>

        {/* Corps du modal : limite la hauteur et active le scroll si nécessaire */}
        <div className="mt-4">
          <div className="max-h-[60vh] overflow-y-auto pr-4">
            <p className="text-sm text-muted-foreground">
              {project?.description}
            </p>

            {/* Lien optionnel vers le projet entier */}
            {project?.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-4 text-primary hover:text-foreground transition-colors"
              >
                Voir le projet complet
                <span>→</span>
              </a>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ProjectDialog;
