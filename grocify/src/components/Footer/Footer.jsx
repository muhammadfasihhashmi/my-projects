function Footer() {
  return (
    <footer className="bg-orange-400 text-gray-300 py-6 mt-20">
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-center justify-between gap-3 px-5">
        <p className="text-sm">
          © {new Date().getFullYear()} GroceryStore. All rights reserved.
        </p>
        <p className="text-sm">
          Made with <span className="text-red-500">❤️</span> by Fasih
        </p>
      </div>
    </footer>
  );
}

export default Footer;
