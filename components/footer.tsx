export function Footer() {
  return (
    <footer className="py-8 px-4 border-t bg-muted/30">
      <div className="max-w-7xl mx-auto text-center">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Prem — Built with modern web technologies
        </p>
      </div>
    </footer>
  )
}
