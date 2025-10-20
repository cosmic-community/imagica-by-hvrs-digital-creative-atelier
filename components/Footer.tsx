export default function Footer() {
  return (
    <footer className="bg-secondary border-t border-border-primary">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-gradient mb-4">IMAGICA BY HVRS</h3>
            <p className="text-text-secondary">
              We are the architects of your imagination.
            </p>
          </div>

          {/* Core Functions */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Core Functions</h4>
            <ul className="space-y-2 text-text-secondary">
              <li>The Alchemy of Ideas</li>
              <li>Architectural Storytelling</li>
              <li>The Synthesis of Art and Commerce</li>
              <li>Visionary Collaboration</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Get In Touch</h4>
            <p className="text-text-secondary mb-2">
              Ready to transform your vision into reality?
            </p>
            <p className="text-accent">
              Let's imagine together.
            </p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border-primary text-center text-text-secondary">
          <p>&copy; {new Date().getFullYear()} IMAGICA BY HVRS. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}