import React from "react";
export default function SectionHeading({eyebrow,title,description}) {
 return <div className="mb-9"><div className="mb-4 flex items-center gap-2 text-xs font-bold text-j-muted"><span className="h-2 w-2 rounded-full bg-[#a9d9bf]"/>{eyebrow}</div><h1 className="mb-4 font-display text-4xl font-bold leading-[1.03] tracking-[-.055em] sm:text-5xl lg:text-6xl">{title}</h1>{description&&<p className="max-w-2xl text-sm leading-7 text-j-muted sm:text-base">{description}</p>}</div>;
}
