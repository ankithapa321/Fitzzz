/* Utility pages: 404. */
import Button from "../components/ui/Button";
import usePageTitle from "./usePageTitle";

export function NotFound() {
  usePageTitle("Page not found");
  return (
    <section className="bg-navy-gradient grid min-h-[70vh] place-items-center px-4 text-center text-[#cfdce8]">
      <div>
        <p className="font-display text-8xl text-brand">404</p>
        <h1 className="mt-4 font-display text-4xl font-semibold text-white">This page needs a repair</h1>
        <p className="mx-auto mt-3 max-w-md">The page you’re looking for doesn’t exist or has moved.</p>
        <Button href="/" className="mt-8">Back to home</Button>
      </div>
    </section>
  );
}
