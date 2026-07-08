import { MapPin, Tag } from "lucide-react";

interface ProductProps {
  name: string;
  price: number;
  shop: string;
  type: "retail" | "thrift";
}

export default function ProductCard({ name, price, shop, type }: ProductProps) {
  return (
    <div className="bg-white border-2 border-slate-200 p-3 shadow-sm hover:shadow-md transition-all group relative">
      {/* Type Badge */}
      <div
        className={`absolute top-2 right-2 text-[10px] font-bold px-2 py-1 uppercase tracking-tighter z-10 
        ${type === "thrift" ? "bg-red-800 text-white" : "bg-blue-950 text-white"}`}
      >
        {type}
      </div>

      {/* Image Placeholder */}
      <div className="w-full h-40 bg-slate-100 mb-3 border border-slate-200 flex items-center justify-center overflow-hidden">
        <span className="text-slate-300 italic text-sm group-hover:scale-110 transition-transform">
          Image Preview
        </span>
      </div>

      {/* Details */}
      <h3 className="font-bold text-blue-950 uppercase text-sm truncate">
        {name}
      </h3>
      <div className="flex items-center gap-1 text-slate-500 text-[10px] font-sans uppercase mb-2">
        <MapPin size={10} className="text-red-800" />
        {shop}
      </div>

      <div className="flex justify-between items-center border-t border-slate-100 pt-2">
        <span className="text-lg font-bold text-slate-900">${price}</span>
        <button className="text-[10px] font-bold uppercase tracking-widest border-b-2 border-blue-950 hover:text-red-800 hover:border-red-800 transition-colors">
          View Detail
        </button>
      </div>
    </div>
  );
}
