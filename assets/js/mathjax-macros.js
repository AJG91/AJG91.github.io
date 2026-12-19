window.MathJax = window.MathJax || {};
window.MathJax.tex = window.MathJax.tex || {};

window.MathJax.tex.macros = {
  ...(window.MathJax.tex.macros || {}),

  // Number systems
  C: "\\mathbb{C}",
  R: "\\mathbb{R}",

  // Spaces and domains
  Hil: "\\mathcal{H}",
  VN: "\\mathcal{V}_{N}",
  dom: "\\mathcal{D}",

  // Quantum mechanical operators
  Ham: "\\hat{H}",
  I: "\\mathbf{I}",

  // Vector quantities
  F: "\\mathbf{F}",
  E: "\\mathbf{E}",
  B: "\\mathbf{B}",
  vvec: "\\mathbf{v}",
  xvec: "\\mathbf{x}",

  // Derivatives
  deriv: ["\\frac{\\mathrm{d} #1}{\\mathrm{d} #2}", 2],
  dderiv: ["\\frac{\\mathrm{d}^2 #1}{\\mathrm{d} #2^2}", 2],

  // Tensor notation
  kdelta: ["\\delta_{#1#2}", 2],
  levi: ["\\varepsilon_{#1#2#3}", 3],

  // Mathematical operations
  cross: "\\times",
  abs: ["\\left|#1\\right|", 1],
  norm: ["\\left\\lVert#1\\right\\rVert", 1],

  // Dirac notation
  inner: ["\\left\\langle #1\\,\\middle\\vert\\,#2\\right\\rangle", 2],
  expect: ["\\left\\langle #1\\,\\middle\\vert\\,#2\\,\\middle\\vert\\,#1\\right\\rangle", 2]
};