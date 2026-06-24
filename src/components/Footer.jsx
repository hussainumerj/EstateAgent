function Footer() {
  return (
    // Dark footer with subtle text - sits at bottom of every page
    <footer className="bg-zinc-900 text-zinc-500 text-center py-6 text-xs mt-10">
      {/* Brand name - brighter color to stand out from other footer text */}
      <p className="text-zinc-300 font-semibold text-sm">EstateAgent</p>
      {/* Copyright notice with current year */}
      <p className="mt-1">© 2026 EstateAgent. All rights reserved.</p>
    </footer>
  );
}

export default Footer;