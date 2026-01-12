
import React from 'react';

interface NodeCardProps {
  title: string;
  role: string;
  description: string;
  badge: {
    label: string;
    icon: string;
    color: string;
  };
  metrics: { label: string; value: string; tooltip: string }[];
  image: string;
}

const NodeCard: React.FC<NodeCardProps> = ({ title, role, description, badge, metrics, image }) => (
  <article className="glass group p-8 rounded-3xl flex flex-col h-full hover:border-[#00FFC2]/30 transition-all focus-within:border-[#00FFC2]/50">
    <div className="mb-6 relative h-48 rounded-2xl overflow-hidden">
      <img src={image} alt={`Visual representation of ${title} in the field`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#001a1c] to-transparent opacity-60"></div>
    </div>
    
    <div className={`inline-flex items-center px-3 py-1 rounded-full mb-4 text-xs font-bold uppercase tracking-wider self-start ${badge.color}`}>
      <span className="mr-1" aria-hidden="true">{badge.icon}</span>
      {badge.label}
    </div>

    <h3 className="text-2xl font-bold text-white mb-2">{title}</h3>
    <p className="text-[#00FFC2] text-sm font-semibold mb-4 uppercase tracking-widest">{role}</p>
    <p className="text-slate-400 text-sm leading-relaxed mb-8 flex-grow">
      {description}
    </p>

    <div className="grid grid-cols-2 gap-4 border-t border-slate-800 pt-6" role="list">
      {metrics.map((m, idx) => (
        <div 
          key={idx} 
          role="listitem" 
          className="relative group/tooltip cursor-help outline-none"
          tabIndex={0}
          aria-label={`${m.label}: ${m.value}. ${m.tooltip}`}
        >
          <div className="text-[#00FFC2] font-bold text-lg">{m.value}</div>
          <div className="text-slate-500 text-[10px] uppercase tracking-tighter">{m.label}</div>
          
          {/* Accessible Tooltip */}
          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 px-3 py-2 bg-[#002b2e] border border-[#00FFC2]/30 text-white text-[10px] font-medium rounded-lg opacity-0 translate-y-2 group-hover/tooltip:opacity-100 group-hover/tooltip:translate-y-0 group-focus-within/tooltip:opacity-100 group-focus-within/tooltip:translate-y-0 transition-all pointer-events-none z-20 w-40 text-center shadow-2xl backdrop-blur-md">
             {m.tooltip}
             <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-[#002b2e]"></div>
          </div>
        </div>
      ))}
    </div>
  </article>
);

const WorkforceGrid: React.FC = () => {
  const nodes: NodeCardProps[] = [
    {
      title: "Blue Giggers",
      role: "Labor & Seeding",
      description: "Coastal fishing families leveraging their maritime skills to cultivate seaweed. Guaranteed instant payouts for every harvested batch via mobile financial services.",
      badge: {
        label: "bKash Verified",
        icon: "💸",
        color: "bg-pink-500/10 text-pink-400 border border-pink-500/20"
      },
      metrics: [
        { 
          label: "Avg. Daily Earn", 
          value: "৳1,200", 
          tooltip: "Guaranteed minimum daily wage for verified seaweed collection cycles." 
        },
        { 
          label: "Active Families", 
          value: "2,400+", 
          tooltip: "Total participating households currently active in the St. Martin's cluster." 
        }
      ],
      image: "https://images.unsplash.com/photo-1516496636080-14fb876e029d?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Blue Verifiers",
      role: "Scientific Oracle",
      description: "University STEM students acting as human-in-the-loop nodes. They verify seaweed quality and carbon sequestration metrics using mobile spectral analysis.",
      badge: {
        label: "Oracle Certification",
        icon: "🔬",
        color: "bg-blue-500/10 text-blue-400 border border-blue-500/20"
      },
      metrics: [
        { 
          label: "Trust Score", 
          value: "99.8%", 
          tooltip: "Aggregate accuracy rating based on double-blind verification cycles." 
        },
        { 
          label: "Student Nodes", 
          value: "450", 
          tooltip: "Number of unique university students participating in decentralized verification." 
        }
      ],
      image: "https://images.unsplash.com/photo-1523240715630-991e860951a3?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Blue Artisans",
      role: "Value Addition",
      description: "Local women-led collectives transforming raw seaweed into high-value bioplastics and organic fertilizer, driving micro-entrepreneurship in the village hubs.",
      badge: {
        label: "Social Impact",
        icon: "🌱",
        color: "bg-green-500/10 text-green-400 border border-green-500/20"
      },
      metrics: [
        { 
          label: "Women Lead", 
          value: "85%", 
          tooltip: "Percentage of cooperative leadership positions held by coastal women artisans." 
        },
        { 
          label: "Product Skus", 
          value: "12", 
          tooltip: "Unique seaweed-derived products currently in production for export." 
        }
      ],
      image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {nodes.map((node, idx) => (
        <NodeCard key={idx} {...node} />
      ))}
    </div>
  );
};

export default WorkforceGrid;
