import { Heart } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="py-8 px-4 border-t border-border">
      <div className="container mx-auto text-center">
        <p className="text-muted-foreground flex items-center justify-center gap-2">
          © 2025 Arrk Raj. Built with <Heart className="w-4 h-4 text-primary fill-primary" /> using React & Tailwind CSS
        </p>
      </div>
    </footer>
  );
};
