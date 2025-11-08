export default function Footer() {
  return (
    <footer className="bg-card py-8 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-muted-foreground text-sm" data-testid="text-copyright">
          &copy; {new Date().getFullYear()} Solvix Healthcare. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
