import { T } from "gt-next";

export default function Footer() {
  return (
    <footer className="bg-[#141414] border-t border-neutral-800 py-8 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <T>
          <div className="text-center">
            <p className="text-neutral-500 text-sm mb-4">
              This is an example application built with{" "}
              <a
                href="https://generaltranslation.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#E50914] hover:underline"
              >
                General Translation
              </a>{" "}
              to demonstrate internationalization. It is not a real streaming service.
            </p>
            <div className="flex justify-center gap-6 text-neutral-600 text-xs">
              <a href="https://www.imdb.com" target="_blank" rel="noopener noreferrer" className="hover:text-neutral-400 transition-colors">
                IMDb
              </a>
              <a href="https://www.themoviedb.org" target="_blank" rel="noopener noreferrer" className="hover:text-neutral-400 transition-colors">
                TMDB
              </a>
              <a href="https://www.rottentomatoes.com" target="_blank" rel="noopener noreferrer" className="hover:text-neutral-400 transition-colors">
                Rotten Tomatoes
              </a>
            </div>
            <p className="text-neutral-700 text-xs mt-4">
              StreamFlix Demo &copy; 2024. All movie data is fictional.
            </p>
          </div>
        </T>
      </div>
    </footer>
  );
}
