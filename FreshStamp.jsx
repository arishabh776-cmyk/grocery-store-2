export default function FreshStamp({ text, color }) {
  return (
    <div
      className="absolute top-2.5 right-2.5 rounded-full px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider whitespace-nowrap"
      style={{
        transform: "rotate(7deg)",
        border: `1.5px solid ${color}`,
        color,
        background: "rgba(250,247,240,0.92)",
      }}
    >
      {text}
    </div>
  );
}
