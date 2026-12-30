/** Book-specific settings — the only file that differs between mecmath editions. */
export default {
  srcRoot: 'mecmath-vector-calculus',
  masterTex: 'calc3book.tex',
  masterBase: 'calc3book',
  bookTitle: 'Vector Calculus',
  keywords: 'Vector Calculus, Calculus, Mathematics, Open Textbook, Michael Corral',
  tagline: 'An Open Textbook (Michael Corral)',
  description:
    'Vector Calculus by Michael Corral covers multivariable calculus: vectors, ' +
    'partial derivatives, multiple integrals, and line and surface integrals.',
  pdfPrefix: 'calc3',
  pageFloor: 25,
  // Known renderer gaps tolerated by scripts/verify-build.js.
  maxWarnings: 10,
  maxUnknownConstructs: 40,
  sourceUrl: 'https://www.mecmath.net/',
  sourceLabel: 'mecmath.net',
  libreTextsUrl:
    'https://math.libretexts.org/Bookshelves/Calculus/Vector_Calculus_(Corral)',
  libreTextsLabel: 'LibreTexts (Vector Calculus)',
  license: 'GFDL-1.2',
  licenseUrl: 'https://www.gnu.org/licenses/old-licenses/fdl-1.2.html',
  licenseLabel: 'GNU Free Documentation License 1.2',
};
