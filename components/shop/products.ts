"use client";

const form = "/images/solve-form.jpg";
const shift = "/images/solve-shift.jpg";
const motionLook = "/images/solve-motion.jpg";
const frame = "/images/solve-frame.jpg";
const edge = "/images/solve-edge.jpg";
const after = "/images/solve-after.jpg";

export type Product = {
  id: string;
  code: string;
  name: string;
  desc: string;
  price: number;
  img: string;
  alt: string;
};

export const products: Product[] = [
  {
    id: "form-01",
    code: "FORM 01",
    name: "Sculpted Cream Blazer",
    desc: "Unlined shoulder, dropped seam. Structure that still breathes.",
    price: 4990,
    img: form,
    alt: "Model in a sculpted cream blazer",
  },
  {
    id: "shift-02",
    code: "SHIFT 02",
    name: "Dusty Rose Satin Set",
    desc: "Asymmetric wrap in fluid satin that shifts with every step.",
    price: 5490,
    img: shift,
    alt: "Model in a dusty rose satin wrap set",
  },
  {
    id: "motion-03",
    code: "MOTION 03",
    name: "Technical Cargo",
    desc: "Wide-leg technical weave finished with silver hardware.",
    price: 4490,
    img: motionLook,
    alt: "Model in technical cargo trousers and cherry shell",
  },
  {
    id: "frame-04",
    code: "FRAME 04",
    name: "Structured Knit Top",
    desc: "Dense rib with a sculpted neckline. A second skin with spine.",
    price: 2990,
    img: frame,
    alt: "Model in a structured cream ribbed knit top",
  },
  {
    id: "edge-05",
    code: "EDGE 05",
    name: "Oversized Tailored Shirt",
    desc: "Deep cherry poplin, cut long and loose through the body.",
    price: 3490,
    img: edge,
    alt: "Model in an oversized deep cherry tailored shirt",
  },
  {
    id: "after-06",
    code: "AFTER 06",
    name: "Evening Statement Dress",
    desc: "Bias-cut rose drape built for the last hour of the night.",
    price: 5990,
    img: after,
    alt: "Model in a dusty rose evening statement dress",
  },
];

export const formatPrice = (value: number) =>
  `₹${value.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;
